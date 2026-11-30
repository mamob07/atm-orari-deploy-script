import config from '@payload-config'
import { getPayload, ValidationError } from 'payload'
import { appAuth, publicFavorites, publicUser } from '@/lib/app-auth'
import { logEvent } from '@/lib/app-log'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { email?: unknown; password?: unknown; name?: unknown }
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 80) : ''
  const errors: Record<string, string> = {}
  if (!EMAIL.test(email)) errors.email = 'Inserisci un indirizzo email valido.'
  if (password.length < 8) errors.password = 'La password deve avere almeno 8 caratteri.'
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 })

  const payload = await getPayload({ config })
  try {
    // Only allowlisted fields; `role` is protected by field access and defaults to "user"
    await payload.create({
      collection: 'users',
      overrideAccess: false,
      data: { email, password, name: name || undefined },
    })
  } catch (err) {
    const duplicate =
      err instanceof ValidationError && err.data.errors.some((e) => e.path === 'email')
    return Response.json(
      {
        ok: false,
        errors: duplicate
          ? { email: 'Esiste già un account con questa email.' }
          : { form: 'Registrazione non riuscita. Riprova.' },
      },
      { status: duplicate ? 409 : 500 },
    )
  }
  await logEvent(payload, 'info', 'auth', 'Nuovo account registrato', { email })
  const user = await appAuth.login(email, password)
  return Response.json({ ok: true, user: publicUser(user), favorites: publicFavorites(user) })
}
