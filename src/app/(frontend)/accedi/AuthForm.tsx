'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'
import { session, useSession } from '@/lib/favorites'
import { Icon } from '@/components/Icon'

function Field({
  label,
  error,
  ...props
}: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-white/80">{label}</span>
      <input
        {...props}
        className={`mt-2 h-14 w-full rounded-2xl border-2 bg-ink px-4 text-lg font-semibold outline-none transition placeholder:font-medium placeholder:text-muted/70 focus:border-accent ${
          error ? 'border-red-400/70' : 'border-line'
        }`}
      />
      {error && <span className="mt-1.5 block text-sm text-red-300">{error}</span>}
    </label>
  )
}

export function AuthForm() {
  const router = useRouter()
  const { status } = useSession()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [pending, setPending] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (status === 'user') router.replace('/account')
  }, [status, router])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') ?? '')
    const password = String(form.get('password') ?? '')
    const name = String(form.get('name') ?? '')
    setPending(true)
    setErrors({})
    const res = mode === 'login' ? await session.login(email, password) : await session.signup(email, password, name)
    setPending(false)
    if (res.ok) router.push('/')
    else setErrors(res.errors ?? { form: res.error ?? 'Operazione non riuscita.' })
  }

  return (
    <main className="mx-auto max-w-md px-4 pt-8 sm:px-5">
      <div className="px-1">
        <span className="grid size-14 place-items-center rounded-2xl bg-accent text-ink">
          <Icon name="user" className="size-7" strokeWidth={2.2} />
        </span>
        <h2 className="mt-5 text-[30px] font-extrabold leading-tight">
          {mode === 'login' ? 'Bentornato' : 'Crea il tuo account'}
        </h2>
        <p className="mt-2 text-muted">
          I tuoi preferiti vengono salvati nell&apos;account e sincronizzati su tutti i dispositivi.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 rounded-2xl bg-panel p-1" role="tablist">
        {(['login', 'signup'] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m)
              setErrors({})
            }}
            className={`h-11 rounded-xl text-[15px] font-bold transition ${
              mode === m ? 'bg-raise text-white' : 'text-muted hover:text-white'
            }`}
          >
            {m === 'login' ? 'Accedi' : 'Registrati'}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
        {mode === 'signup' && (
          <Field label="Nome (facoltativo)" name="name" autoComplete="name" placeholder="Come ti chiami?" />
        )}
        <Field
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="nome@esempio.it"
          error={errors.email}
        />
        <Field
          label="Password"
          name="password"
          type="password"
          required
          minLength={mode === 'signup' ? 8 : undefined}
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          placeholder={mode === 'signup' ? 'Almeno 8 caratteri' : '••••••••'}
          error={errors.password}
        />
        {errors.form && (
          <p className="flex items-start gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-200">
            <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
            {errors.form}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-accent text-lg font-bold text-ink transition hover:bg-accent-soft disabled:opacity-60"
        >
          {pending && <Icon name="refresh" className="size-5 animate-spin" />}
          {mode === 'login' ? 'Accedi' : 'Crea account'}
        </button>
      </form>

      <p className="mt-6 px-1 text-sm text-muted">
        I preferiti già salvati su questo dispositivo verranno aggiunti al tuo account.
      </p>
    </main>
  )
}
