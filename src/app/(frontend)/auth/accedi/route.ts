import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth, publicFavorites, publicUser } from '@/lib/app-auth'
import { logEvent } from '@/lib/app-log'

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { email?: unknown; password?: unknown }
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''
  if (!email || !password) {
    return Response.json({ ok: false, error: 'Inserisci email e password.' }, { status: 400 })
  }
  try {
    const user = await appAuth.login(email, password)
    return Response.json({ ok: true, user: publicUser(user), favorites: publicFavorites(user) })
  } catch (err) {
    const locked = err instanceof Error && /locked/i.test(err.message)
    const payload = await getPayload({ config })
    await logEvent(payload, 'warn', 'auth', locked ? 'Account temporaneamente bloccato' : 'Accesso non riuscito', { email }, { throttleKey: `login:${email}`, throttleMs: 5 * 60 * 1000 })
    return Response.json(
      {
        ok: false,
        error: locked
          ? 'Troppi tentativi: account bloccato per 10 minuti.'
          : 'Email o password non corretti.',
      },
      { status: 401 },
    )
  }
}
