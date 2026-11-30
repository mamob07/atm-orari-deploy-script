import { getDataset, getStopTimetable, safeDecode } from '@/lib/gtfs-server'
import type { StopTimetable } from '@/lib/atm'

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const id = safeDecode((await ctx.params).id)
  const [data, dataset] = await Promise.all([getStopTimetable(id), getDataset()])
  if (!data) return Response.json({ error: 'not_found' }, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  const body: StopTimetable = { ...data, days: dataset.days }
  return Response.json(body, {
    headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400' },
  })
}
