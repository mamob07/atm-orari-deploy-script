// Server-only app-user authentication, isolated from the Payload Admin (CMS)
// session: it reads only the `app-session` cookie and accepts only `users`.
import config from '@payload-config'
import { cookies } from 'next/headers'
import { getPayload } from 'payload'
import type { User } from '@/payload-types'

export const APP_SESSION_COOKIE = 'app-session'
const MAX_AGE = 60 * 60 * 24 * 30 // matches Users.auth.tokenExpiration

// SameSite=None + Partitioned so the session also works inside the Make preview iframe
const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'none' as const,
  partitioned: true,
  path: '/',
}

export type AppUser = User & { collection: 'users' }

export function createAppAuth(collection: 'users') {
  return {
    async getUser(): Promise<AppUser | null> {
      const token = (await cookies()).get(APP_SESSION_COOKIE)?.value
      if (!token) return null
      try {
        const payload = await getPayload({ config })
        const { user } = await payload.auth({ headers: new Headers({ Authorization: `JWT ${token}` }) })
        if (!user || user.collection !== collection) return null
        return user as AppUser
      } catch {
        return null
      }
    },

    async login(email: string, password: string): Promise<AppUser> {
      const payload = await getPayload({ config })
      const result = await payload.login({ collection, data: { email, password }, overrideAccess: false })
      if (!result.token || !result.user) throw new Error('Login non riuscito')
      ;(await cookies()).set(APP_SESSION_COOKIE, result.token, { ...cookieOptions, maxAge: MAX_AGE })
      return { ...result.user, collection } as AppUser
    },

    async logout() {
      ;(await cookies()).set(APP_SESSION_COOKIE, '', { ...cookieOptions, maxAge: 0 })
    },
  }
}

export const appAuth = createAppAuth('users')

export function publicUser(user: AppUser) {
  return { email: user.email, name: user.name ?? null, role: user.role ?? 'user' }
}

export function publicFavorites(user: AppUser) {
  return (user.favorites ?? []).map((f) => ({
    stopId: f.stopId,
    name: f.name ?? f.stopId,
    dest: f.dest ?? '',
    routes: f.routes ?? [],
  }))
}
