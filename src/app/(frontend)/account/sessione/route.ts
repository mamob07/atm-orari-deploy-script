import { appAuth, publicFavorites, publicUser } from '@/lib/app-auth'

export async function GET() {
  const user = await appAuth.getUser()
  return Response.json(
    user ? { user: publicUser(user), favorites: publicFavorites(user) } : { user: null, favorites: [] },
    { headers: { 'Cache-Control': 'private, no-store' } },
  )
}
