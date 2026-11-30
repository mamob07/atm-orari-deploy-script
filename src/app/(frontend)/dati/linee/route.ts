import { getRoutes } from '@/lib/gtfs-server'

export async function GET() {
  const data = await getRoutes()
  // Never let browsers or the CDN keep an empty list (e.g. during an import)
  if (!data.length) {
    return Response.json(data, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
  return Response.json(data, {
    headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400' },
  })
}
