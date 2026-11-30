// Server-side reads of the timetable dataset stored in Payload by the nightly
// `importGtfs` job. Every read is cached under the `gtfs` tag, which the job
// invalidates after a successful import.
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import { bucketOf, type RouteInfo, type ServiceDays, type StopInfo, type StopSchedule } from './atm'

const TAG = 'gtfs'
const DAY = 60 * 60 * 24

export type DatasetInfo = {
  activeVersion: string | null
  days: ServiceDays
  feedVersion: string
  validTo: string
  importedAt: string | null
  routes: RouteInfo[]
}

export const getDataset = unstable_cache(
  async (): Promise<DatasetInfo> => {
    const payload = await getPayload({ config })
    const g = await payload.findGlobal({
      slug: 'timetable-dataset',
      overrideAccess: false,
      select: { scheduleVersion: true, days: true, feedVersion: true, validTo: true, importedAt: true, routes: true },
    })
    const days = g.days as ServiceDays | null | undefined
    return {
      activeVersion: g.scheduleVersion ?? null,
      days: days && Array.isArray(days.dates) ? days : { dates: [], groups: [] },
      feedVersion: g.feedVersion ?? '',
      validTo: g.validTo ?? '',
      importedAt: g.importedAt ?? null,
      routes: Array.isArray(g.routes) ? (g.routes as RouteInfo[]) : [],
    }
  },
  ['gtfs-dataset-v2'],
  // Short-lived: the pointer to the active version must pick up imports that
  // could not invalidate the cache (e.g. jobs run outside a Next.js request)
  { tags: [TAG], revalidate: 300 },
)

export async function getRoutes() {
  return (await getDataset()).routes
}

export async function getRouteMap() {
  return new Map((await getRoutes()).map((r) => [r.id, r]))
}

// Keyed by dataset version, so a new import never serves stale data
const getStopsForVersion = unstable_cache(
  async (activeVersion: string): Promise<StopInfo[]> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'timetable-chunks',
      overrideAccess: false,
      where: { version: { equals: activeVersion } },
      select: { stops: true },
      pagination: false,
      depth: 0,
    })
    return docs
      .flatMap((d) => (Array.isArray(d.stops) ? (d.stops as StopInfo[]) : []))
      .sort((a, b) => a.n.localeCompare(b.n, 'it') || a.id.localeCompare(b.id))
  },
  ['gtfs-stops-v2'],
  { tags: [TAG], revalidate: DAY },
)

export async function getStops(): Promise<StopInfo[]> {
  const { activeVersion } = await getDataset()
  return activeVersion ? getStopsForVersion(activeVersion) : []
}

export async function getStop(stopId: string) {
  return (await getStops()).find((s) => s.id === stopId)
}

const getScheduleForVersion = unstable_cache(
  async (activeVersion: string, stopId: string): Promise<StopSchedule | null> => {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'timetable-chunks',
      overrideAccess: false,
      where: {
        and: [{ version: { equals: activeVersion } }, { bucket: { equals: bucketOf(stopId) } }],
      },
      select: { timetables: true },
      limit: 1,
      depth: 0,
    })
    const tables = docs[0]?.timetables as Record<string, StopSchedule> | undefined
    return tables?.[stopId] ?? null
  },
  ['gtfs-stop-schedule-v2'],
  { tags: [TAG], revalidate: DAY },
)

export async function getStopTimetable(stopId: string): Promise<StopSchedule | null> {
  const { activeVersion } = await getDataset()
  return activeVersion ? getScheduleForVersion(activeVersion, stopId) : null
}

export function safeDecode(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}
