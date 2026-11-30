// Downloads the official ATM/AMAT GTFS feed and stores a compact timetable
// dataset in Payload. Run by the `importGtfs` job (see src/jobs/importGtfs.ts).
import { Inflate, inflateSync } from 'fflate'
import type { Payload } from 'payload'
import { BUCKETS, bucketOf, type RouteInfo, type ServiceDays, type StopInfo, type StopSchedule } from './atm'

const CKAN_PACKAGE =
  'https://dati.comune.milano.it/api/3/action/package_show?id=ae3f3db9-de61-45b7-94e7-9395c0e3ef53'

export const GTFS_TAG = 'gtfs'

// ---------------------------------------------------------------- CSV / ZIP

function parseLine(line: string): string[] {
  const res: string[] = []
  let cur = ''
  let q = false
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    if (q) {
      if (c === '"') {
        if (line[i + 1] === '"') {
          cur += '"'
          i++
        } else q = false
      } else cur += c
    } else if (c === '"') q = true
    else if (c === ',') {
      res.push(cur)
      cur = ''
    } else cur += c
  }
  res.push(cur)
  return res
}

type ZipEntry = { method: number; size: number; offset: number }

function readZip(buf: Uint8Array): Map<string, ZipEntry> {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  let eocd = -1
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 66000); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i
      break
    }
  }
  if (eocd < 0) throw new Error('Archivio GTFS non valido')
  const count = view.getUint16(eocd + 10, true)
  let p = view.getUint32(eocd + 16, true)
  const dec = new TextDecoder()
  const entries = new Map<string, ZipEntry>()
  for (let n = 0; n < count; n++) {
    if (view.getUint32(p, true) !== 0x02014b50) throw new Error('Indice ZIP non valido')
    const method = view.getUint16(p + 10, true)
    const size = view.getUint32(p + 20, true)
    const nameLen = view.getUint16(p + 28, true)
    const extraLen = view.getUint16(p + 30, true)
    const commentLen = view.getUint16(p + 32, true)
    const local = view.getUint32(p + 42, true)
    const name = dec.decode(buf.subarray(p + 46, p + 46 + nameLen))
    const lName = view.getUint16(local + 26, true)
    const lExtra = view.getUint16(local + 28, true)
    entries.set(name.split('/').pop()!, { method, size, offset: local + 30 + lName + lExtra })
    p += 46 + nameLen + extraLen + commentLen
  }
  return entries
}

function rawData(buf: Uint8Array, e: ZipEntry) {
  return buf.subarray(e.offset, e.offset + e.size)
}

function readText(buf: Uint8Array, entries: Map<string, ZipEntry>, name: string) {
  const e = entries.get(name)
  if (!e) throw new Error(`File ${name} mancante nel feed`)
  const data = e.method === 0 ? rawData(buf, e) : inflateSync(rawData(buf, e))
  return new TextDecoder().decode(data)
}

/** Streams a (possibly huge) entry line by line without inflating it all in memory. */
function eachLine(
  buf: Uint8Array,
  entries: Map<string, ZipEntry>,
  name: string,
  fn: (line: string) => void,
) {
  const e = entries.get(name)
  if (!e) throw new Error(`File ${name} mancante nel feed`)
  const dec = new TextDecoder()
  let rest = ''
  const handle = (chunk: Uint8Array, final: boolean) => {
    const text = rest + dec.decode(chunk, { stream: !final })
    const lines = text.split('\n')
    rest = lines.pop() ?? ''
    for (const l of lines) fn(l)
    if (final && rest) fn(rest)
  }
  const data = rawData(buf, e)
  if (e.method === 0) return handle(data, true)
  const inflate = new Inflate()
  inflate.ondata = handle
  const CHUNK = 1 << 20
  for (let i = 0; i < data.length; i += CHUNK) {
    inflate.push(data.subarray(i, i + CHUNK), i + CHUNK >= data.length)
  }
}

function rows(text: string): Record<string, string>[] {
  const lines = text.replace(/^\uFEFF/, '').split('\n')
  const header = parseLine(lines[0].replace(/\r$/, ''))
  const out: Record<string, string>[] = []
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].replace(/\r$/, '')
    if (!line) continue
    const cols = parseLine(line)
    const row: Record<string, string> = {}
    header.forEach((h, j) => (row[h] = cols[j] ?? ''))
    out.push(row)
  }
  return out
}

// ---------------------------------------------------------------- Dataset

export type BuiltDataset = {
  routes: RouteInfo[]
  stops: StopInfo[]
  /** Per stop: `{ p: patterns, r: { routeId: { dest, d: [[pattern, times, dests?]] } } }`. */
  timetables: Map<string, StopSchedule>
  days: ServiceDays
  validFrom: string
  validTo: string
}

/**
 * Builds date-exact timetables. Every feed date maps to a "service group" (its
 * exact set of active services, from calendar_dates); each departure stores the
 * groups it runs on, deduplicated per stop as patterns of group ids.
 */
export function buildDataset(buf: Uint8Array): BuiltDataset {
  const entries = readZip(buf)

  // Service groups: dates with an identical set of active services share a group
  const dateServices = new Map<string, Set<string>>()
  for (const r of rows(readText(buf, entries, 'calendar_dates.txt'))) {
    if (r.exception_type !== '1') continue
    if (!dateServices.has(r.date)) dateServices.set(r.date, new Set())
    dateServices.get(r.date)!.add(r.service_id)
  }
  const dates = [...dateServices.keys()].sort()
  const groupKeys = new Map<string, number>()
  const dateGroup = dates.map((d) => {
    const key = [...dateServices.get(d)!].sort().join('|')
    if (!groupKeys.has(key)) groupKeys.set(key, groupKeys.size)
    return groupKeys.get(key)!
  })
  const serviceGroupSets = new Map<string, Set<number>>()
  dates.forEach((d, i) => {
    for (const s of dateServices.get(d)!) {
      if (!serviceGroupSets.has(s)) serviceGroupSets.set(s, new Set())
      serviceGroupSets.get(s)!.add(dateGroup[i])
    }
  })
  const serviceIndex = new Map<string, number>()
  const serviceGroups: number[][] = []
  for (const [s, g] of serviceGroupSets) {
    serviceIndex.set(s, serviceGroups.length)
    serviceGroups.push([...g].sort((a, b) => a - b))
  }

  type Trip = { route: string; svc: number; head: string }
  const trips = new Map<string, Trip>()
  const tripsPerGroup = new Array<number>(groupKeys.size).fill(0)
  for (const r of rows(readText(buf, entries, 'trips.txt'))) {
    const svc = serviceIndex.get(r.service_id)
    if (svc === undefined) continue
    trips.set(r.trip_id, { route: r.route_id, svc, head: r.trip_headsign })
    for (const g of serviceGroups[svc]) tripsPerGroup[g]++
  }
  // Reference weekday (busiest Tue-Thu group): used for line paths and main directions
  let refGroup = 0
  dates.forEach((d, i) => {
    const wd = new Date(`${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}T12:00:00Z`).getUTCDay()
    if (wd >= 2 && wd <= 4 && tripsPerGroup[dateGroup[i]] > tripsPerGroup[refGroup]) refGroup = dateGroup[i]
  })
  const inRef = (t: Trip) => serviceGroups[t.svc].includes(refGroup)

  const routes = new Map<string, Omit<RouteInfo, 'dirs'>>()
  for (const r of rows(readText(buf, entries, 'routes.txt'))) {
    routes.set(r.route_id, {
      id: r.route_id,
      n: r.route_short_name,
      t: Number(r.route_type),
      d: r.route_long_name,
      o: r.x_ordinamento_linea,
    })
  }
  const stops = new Map<string, { id: string; n: string; la: number; lo: number }>()
  for (const r of rows(readText(buf, entries, 'stops.txt'))) {
    stops.set(r.stop_id, { id: r.stop_id, n: r.stop_name, la: +r.stop_lat, lo: +r.stop_lon })
  }

  // Stop times, streamed. Key = minute * 64 + destination index -> services running it
  // Value is a service index, or an array when several services share the departure
  type Entry = { heads: string[]; m: Map<number, number | number[]>; refCount: Map<number, number> }
  const timetable = new Map<string, Map<string, Entry>>()
  const tripStops = new Map<string, [number, string][]>()
  let header: string[] | null = null
  let iTrip = 0, iArr = 0, iDep = 0, iStop = 0, iSeq = 0, iPick = 0
  eachLine(buf, entries, 'stop_times.txt', (raw) => {
    const line = raw.replace(/\r$/, '').replace(/^\uFEFF/, '')
    if (!line) return
    const c = parseLine(line)
    if (!header) {
      header = c
      iTrip = c.indexOf('trip_id')
      iArr = c.indexOf('arrival_time')
      iDep = c.indexOf('departure_time')
      iStop = c.indexOf('stop_id')
      iSeq = c.indexOf('stop_sequence')
      iPick = c.indexOf('pickup_type')
      return
    }
    const trip = trips.get(c[iTrip])
    if (!trip) return
    const stopId = c[iStop]
    const ref = inRef(trip)
    if (ref) {
      let list = tripStops.get(c[iTrip])
      if (!list) tripStops.set(c[iTrip], (list = []))
      list.push([Number(c[iSeq]), stopId])
    }
    if (c[iPick] === '1') return
    let byRoute = timetable.get(stopId)
    if (!byRoute) timetable.set(stopId, (byRoute = new Map()))
    let e = byRoute.get(trip.route)
    if (!e) byRoute.set(trip.route, (e = { heads: [], m: new Map(), refCount: new Map() }))
    let hi = e.heads.indexOf(trip.head)
    if (hi < 0) hi = e.heads.push(trip.head) - 1
    const [hh, mm] = (c[iDep] || c[iArr]).split(':')
    const key = (Number(hh) * 60 + Number(mm)) * 64 + hi
    const svcs = e.m.get(key)
    if (svcs === undefined) e.m.set(key, trip.svc)
    else if (typeof svcs === 'number') {
      if (svcs !== trip.svc) e.m.set(key, [svcs, trip.svc])
    } else if (!svcs.includes(trip.svc)) svcs.push(trip.svc)
    if (ref) e.refCount.set(hi, (e.refCount.get(hi) ?? 0) + 1)
  })

  // Directions per route from reference-weekday stop patterns
  const dist = (a: string, b: string) => {
    const A = stops.get(a)
    const B = stops.get(b)
    if (!A || !B) return Infinity
    return Math.hypot(A.la - B.la, (A.lo - B.lo) * 0.7)
  }
  type Pattern = { stops: string[]; count: number; head: string }
  const patterns = new Map<string, Map<string, Pattern>>()
  for (const [tid, list] of tripStops) {
    list.sort((a, b) => a[0] - b[0])
    const seq = list.map((x) => x[1])
    const trip = trips.get(tid)!
    if (!patterns.has(trip.route)) patterns.set(trip.route, new Map())
    const key = seq.join('>')
    const p = patterns.get(trip.route)!.get(key)
    if (p) p.count++
    else patterns.get(trip.route)!.set(key, { stops: seq, count: 1, head: trip.head })
  }
  const routeOut: RouteInfo[] = []
  for (const route of routes.values()) {
    const pats = [...(patterns.get(route.id)?.values() ?? [])].sort((a, b) => b.count - a.count)
    if (!pats.length) continue
    // Group by origin/terminal, keep frequent groups and drop short-turn subsets
    const byEnds = new Map<string, { count: number; main: Pattern }>()
    for (const p of pats) {
      const key = `${p.stops[0]}>${p.stops[p.stops.length - 1]}`
      const g = byEnds.get(key)
      if (!g) byEnds.set(key, { count: p.count, main: p })
      else {
        g.count += p.count
        if (p.stops.length > g.main.stops.length && p.count >= g.main.count * 0.2) g.main = p
      }
    }
    const groups = [...byEnds.values()]
    const top = Math.max(...groups.map((g) => g.count))
    const kept: { h: string; s: string[]; c: number }[] = []
    for (const g of groups
      .filter((g) => g.count >= top * 0.2)
      .sort((a, b) => b.main.stops.length - a.main.stops.length)) {
      const str = `>${g.main.stops.join('>')}>`
      if (kept.some((k) => `>${k.s.join('>')}>`.includes(str))) continue
      kept.push({ h: g.main.head, s: g.main.stops, c: g.count })
    }
    kept.sort((a, b) => b.c - a.c)
    const first = kept[0]
    const dirs = kept
      .map((k) => ({
        ...k,
        same:
          dist(k.s[k.s.length - 1], first.s[first.s.length - 1]) <=
          dist(k.s[k.s.length - 1], first.s[0]),
      }))
      .sort((a, b) => Number(b.same) - Number(a.same) || b.c - a.c)
      .map(({ h, s }) => ({ h, s }))
    routeOut.push({ ...route, dirs })
  }
  const typeOrder: Record<number, number> = { 1: 0, 0: 1, 3: 2 }
  routeOut.sort(
    (a, b) =>
      (typeOrder[a.t] ?? 9) - (typeOrder[b.t] ?? 9) ||
      a.n.localeCompare(b.n, 'it', { numeric: true }),
  )
  const order = new Map(routeOut.map((r, i) => [r.id, i]))

  const stopOut: StopInfo[] = []
  const tables = new Map<string, StopSchedule>()
  for (const [stopId, byRoute] of timetable) {
    const stop = stops.get(stopId)
    if (!stop) continue
    const patternIndex = new Map<string, number>()
    const p: number[][] = []
    const r: StopSchedule['r'] = {}
    const headCount = new Map<string, number>()
    for (const [rid, e] of byRoute) {
      const byPattern = new Map<number, number[]>()
      for (const [key, svcs] of e.m) {
        const g = new Set<number>()
        for (const s of typeof svcs === 'number' ? [svcs] : svcs) for (const x of serviceGroups[s]) g.add(x)
        const ids = [...g].sort((a, b) => a - b)
        const pk = ids.join(',')
        let pi = patternIndex.get(pk)
        if (pi === undefined) {
          pi = p.push(ids) - 1
          patternIndex.set(pk, pi)
        }
        let list = byPattern.get(pi)
        if (!list) byPattern.set(pi, (list = []))
        list.push(key)
      }
      r[rid] = {
        dest: e.heads,
        d: [...byPattern].map(([pi, keys]) => {
          keys.sort((a, b) => a - b)
          const times = keys.map((k) => Math.floor(k / 64))
          return e.heads.length > 1 ? [pi, times, keys.map((k) => k % 64)] : [pi, times]
        }),
      }
      for (const [hi, n] of e.refCount) headCount.set(e.heads[hi], (headCount.get(e.heads[hi]) ?? 0) + n)
    }
    tables.set(stopId, { p, r })
    stopOut.push({
      id: stopId,
      h: [...headCount].sort((a, b) => b[1] - a[1])[0]?.[0] ?? Object.values(r)[0]?.dest[0] ?? '',
      n: stop.n,
      la: +stop.la.toFixed(5),
      lo: +stop.lo.toFixed(5),
      r: [...byRoute.keys()].sort((a, b) => (order.get(a) ?? 999) - (order.get(b) ?? 999)),
    })
  }

  const fmt = (d?: string) => (d && d.length === 8 ? `${d.slice(6, 8)}/${d.slice(4, 6)}/${d.slice(0, 4)}` : '')
  let validFrom = fmt(dates[0])
  let validTo = fmt(dates[dates.length - 1])
  try {
    const info = rows(readText(buf, entries, 'feed_info.txt'))[0] ?? {}
    validFrom = fmt(info.feed_start_date) || validFrom
    validTo = fmt(info.surface_end_date || info.feed_end_date) || validTo
  } catch {
    // feed_info is optional
  }
  return {
    routes: routeOut,
    stops: stopOut,
    timetables: tables,
    days: { dates, groups: dateGroup },
    validFrom,
    validTo,
  }
}

// ---------------------------------------------------------------- Import

async function withRetry<T>(fn: () => Promise<T>, attempts = 4): Promise<T> {
  for (let n = 1; ; n++) {
    try {
      return await fn()
    } catch (err) {
      if (n >= attempts) throw err
      await new Promise((r) => setTimeout(r, 1000 * 2 ** n))
    }
  }
}

export type ImportStats = {
  downloadMB?: number
  downloadMs?: number
  parseMs?: number
  writeMs?: number
  stops?: number
  routes?: number
  chunks?: number
  largestChunkKB?: number
  memoryMB?: number
}
export type ImportResult = {
  status: 'updated' | 'unchanged'
  message: string
  feedVersion: string
  stats: ImportStats
}

async function revalidate() {
  try {
    const { revalidateTag } = await import('next/cache')
    revalidateTag(GTFS_TAG, { expire: 0 })
  } catch {
    // Outside a Next.js request (e.g. CLI job runs) there is no cache to invalidate
  }
}

export async function importGtfs(
  payload: Payload,
  { force = false }: { force?: boolean } = {},
): Promise<ImportResult> {
  const now = new Date().toISOString()
  try {
    const meta = await fetch(CKAN_PACKAGE, { signal: AbortSignal.timeout(30000) }).then((r) => {
      if (!r.ok) throw new Error(`Portale Open Data: HTTP ${r.status}`)
      return r.json()
    })
    const pkg = meta?.result
    const resource = (pkg?.resources ?? []).find(
      (r: { format?: string; url?: string }) => /gtfs/i.test(r.format ?? '') || /\.zip$/i.test(r.url ?? ''),
    )
    if (!resource?.url) throw new Error('Risorsa GTFS non trovata sul portale Open Data')
    const feedVersion = String(pkg.version || resource.last_modified || '')

    const current = await payload.findGlobal({
      slug: 'timetable-dataset',
      overrideAccess: true,
      select: { feedVersion: true, activeVersion: true, scheduleVersion: true },
    })
    if (!force && current.scheduleVersion && current.feedVersion === feedVersion) {
      const message = `Nessuna nuova versione: il feed ${feedVersion} è già attivo.`
      await payload.updateGlobal({
        slug: 'timetable-dataset',
        overrideAccess: true,
        data: { lastCheckAt: now, lastStatus: 'unchanged', lastMessage: message },
      })
      return { status: 'unchanged', message, feedVersion, stats: {} }
    }

    const stats: ImportStats = {}
    let t = Date.now()
    const res = await fetch(resource.url, { signal: AbortSignal.timeout(180000) })
    if (!res.ok) throw new Error(`Download GTFS: HTTP ${res.status}`)
    const buf = new Uint8Array(await res.arrayBuffer())
    stats.downloadMB = Math.round(buf.length / 1e5) / 10
    stats.downloadMs = Date.now() - t
    t = Date.now()
    const ds = buildDataset(buf)
    stats.parseMs = Date.now() - t
    stats.memoryMB = Math.round(process.memoryUsage().rss / 1e6)
    if (ds.stops.length < 1000 || ds.routes.length < 50) {
      throw new Error(`Feed incompleto (${ds.stops.length} fermate, ${ds.routes.length} linee): importazione annullata`)
    }

    // Write the new version alongside the old one, then switch atomically
    const version = `v2-${feedVersion}-${Date.now().toString(36)}`
    const buckets = Array.from({ length: BUCKETS }, () => ({
      stops: [] as StopInfo[],
      timetables: {} as Record<string, StopSchedule>,
    }))
    for (const s of ds.stops) {
      const b = buckets[bucketOf(s.id)]
      b.stops.push(s)
      b.timetables[s.id] = ds.timetables.get(s.id)!
    }
    // Content API documents are limited to 200 KB
    const largest = Math.max(...buckets.map((b) => JSON.stringify(b).length))
    stats.largestChunkKB = Math.round(largest / 1024)
    if (largest > 195_000) {
      throw new Error(`Blocco orari troppo grande (${Math.round(largest / 1024)} KB): aumentare BUCKETS`)
    }
    // Small parallelism + retries: the Content API rate-limits bursts of writes
    t = Date.now()
    const PARALLEL = 3
    for (let i = 0; i < BUCKETS; i += PARALLEL) {
      await Promise.all(
        buckets.slice(i, i + PARALLEL).map((b, j) =>
          withRetry(() =>
            payload.create({
              collection: 'timetable-chunks',
              overrideAccess: true,
              depth: 0,
              select: { version: true },
              data: { version, bucket: i + j, stops: b.stops, timetables: b.timetables },
            }),
          ),
        ),
      )
    }

    stats.writeMs = Date.now() - t
    stats.stops = ds.stops.length
    stats.routes = ds.routes.length
    stats.chunks = BUCKETS
    const message = `Importato il feed ${feedVersion}: ${ds.stops.length} fermate, ${ds.routes.length} linee.`
    await payload.updateGlobal({
      slug: 'timetable-dataset',
      overrideAccess: true,
      data: {
        scheduleVersion: version,
        feedVersion,
        validFrom: ds.validFrom,
        validTo: ds.validTo,
        stopCount: ds.stops.length,
        routeCount: ds.routes.length,
        routes: ds.routes,
        days: ds.days,
        importedAt: now,
        lastCheckAt: now,
        lastStatus: 'updated',
        lastMessage: message,
      },
    })
    await withRetry(() => payload.delete({
      collection: 'timetable-chunks',
      overrideAccess: true,
      // Keep the legacy dataset (`activeVersion`) readable by previously published code
      where: {
        and: [
          { version: { not_equals: version } },
          ...(current.activeVersion ? [{ version: { not_equals: current.activeVersion } }] : []),
        ],
      },
    }))
    await revalidate()
    return { status: 'updated', message, feedVersion, stats }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    await payload
      .updateGlobal({
        slug: 'timetable-dataset',
        overrideAccess: true,
        data: { lastCheckAt: now, lastStatus: 'failed', lastMessage: `Errore: ${message}` },
      })
      .catch(() => {})
    throw err
  }
}

// ---------------------------------------------------------------- Run log

/**
 * Runs (or skips) an import and records it in `import-runs`, including skipped
 * scheduler wake-ups so the monitoring page shows when the scheduler fires.
 */
export async function runImport(
  payload: Payload,
  { trigger, force = false, ignoreWindow = false }: { trigger: 'scheduled' | 'manual'; force?: boolean; ignoreWindow?: boolean },
) {
  const started = new Date()
  const romeHour = Number(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', hour: '2-digit', hourCycle: 'h23' }).format(started),
  )
  const clock = { utc: started.toISOString().slice(11, 16), rome: `${String(romeHour).padStart(2, '0')}h` }

  if (!ignoreWindow && romeHour !== 2) {
    const summary = `Saltato: ore ${clock.utc} UTC (${romeHour}:00 a Milano), l'importazione avviene alle 2:00`
    await payload
      .create({
        collection: 'import-runs',
        overrideAccess: true,
        depth: 0,
        select: { status: true },
        data: { summary, status: 'skipped', trigger, startedAt: started.toISOString(), finishedAt: started.toISOString(), durationMs: 0, stats: clock },
      })
      .catch(() => {})
    return { status: 'skipped' as const, message: summary }
  }

  const run = await payload.create({
    collection: 'import-runs',
    overrideAccess: true,
    depth: 0,
    data: { summary: 'Importazione in corso…', status: 'running', trigger, startedAt: started.toISOString(), stats: clock },
  })
  const finish = async (data: Record<string, unknown>) => {
    const finished = new Date()
    await payload
      .update({
        collection: 'import-runs',
        id: run.id,
        overrideAccess: true,
        depth: 0,
        select: { status: true },
        data: { ...data, finishedAt: finished.toISOString(), durationMs: finished.getTime() - started.getTime() },
      })
      .catch(() => {})
  }

  try {
    const result = await importGtfs(payload, { force })
    await finish({
      summary: result.message,
      status: result.status,
      feedVersion: result.feedVersion,
      stats: { ...clock, ...result.stats },
    })
    const { logEvent } = await import('./app-log')
    await logEvent(payload, 'info', 'import', result.message, { trigger, ...result.stats })
    await cleanup(payload)
    return { status: result.status, message: result.message }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    await finish({ summary: `Errore: ${message}`, status: 'failed', stats: { ...clock, error: message } })
    const { logEvent } = await import('./app-log')
    await logEvent(payload, 'error', 'import', `Importazione fallita: ${message}`, { trigger })
    throw err
  }
}

/** Retention: import runs for 90 days, app logs for 30 days. */
async function cleanup(payload: Payload) {
  const days = (n: number) => new Date(Date.now() - n * 86400000).toISOString()
  await payload
    .delete({ collection: 'import-runs', overrideAccess: true, where: { startedAt: { less_than: days(90) } } })
    .catch(() => {})
  await payload
    .delete({ collection: 'app-logs', overrideAccess: true, where: { createdAt: { less_than: days(30) } } })
    .catch(() => {})
}
