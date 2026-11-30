import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth, publicFavorites } from '@/lib/app-auth'

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** Replaces the signed-in user's favourite list (validated and allowlisted). */
export async function PUT(req: Request) {
  const user = await appAuth.getUser()
  if (!user) return Response.json({ ok: false, error: 'Accesso richiesto.' }, { status: 401 })

  const body = (await req.json().catch(() => null)) as { favorites?: unknown } | null
  if (!body || !Array.isArray(body.favorites)) {
    return Response.json({ ok: false, error: 'Formato non valido.' }, { status: 400 })
  }
  const seen = new Set<string>()
  const favorites = body.favorites
    .map((f) => {
      const o = (f ?? {}) as Record<string, unknown>
      return {
        stopId: str(o.stopId, 40),
        name: str(o.name, 120),
        dest: str(o.dest, 120),
        routes: Array.isArray(o.routes) ? o.routes.map((r) => str(r, 20)).filter(Boolean).slice(0, 40) : [],
      }
    })
    .filter((f) => f.stopId && !seen.has(f.stopId) && seen.add(f.stopId))
    .slice(0, 50)

  const payload = await getPayload({ config })
  const updated = await payload.update({
    collection: 'users',
    id: user.id,
    user,
    overrideAccess: false,
    depth: 0,
    data: { favorites },
  })
  return Response.json({ ok: true, favorites: publicFavorites({ ...updated, collection: 'users' }) })
}
