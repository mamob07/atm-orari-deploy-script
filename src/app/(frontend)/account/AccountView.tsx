'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { session, useSession } from '@/lib/favorites'
import { Icon } from '@/components/Icon'

export function AccountView() {
  const router = useRouter()
  const { status, user, favorites } = useSession()
  const [leaving, setLeaving] = useState(false)

  if (status === 'loading') return <div className="mx-auto mt-8 h-56 max-w-md animate-pulse rounded-[28px] bg-white/5" />

  if (status === 'guest' || !user) {
    return (
      <main className="mx-auto max-w-md px-4 pt-12 text-center">
        <h2 className="text-2xl font-extrabold">Non hai effettuato l&apos;accesso</h2>
        <p className="mt-3 text-muted">Accedi per salvare i preferiti nel tuo account.</p>
        <Link
          href="/accedi"
          className="mt-8 inline-flex h-12 items-center rounded-2xl bg-accent px-6 text-lg font-bold text-ink transition hover:bg-accent-soft"
        >
          Accedi o registrati
        </Link>
      </main>
    )
  }

  const isAdmin = user.role === 'admin'
  return (
    <main className="mx-auto max-w-md px-4 pt-8 sm:px-5">
      <section className="rounded-[28px] border-2 border-line bg-panel/60 p-6">
        <div className="flex items-center gap-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-accent text-2xl font-extrabold text-ink">
            {(user.name || user.email).charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            {user.name && <p className="truncate text-xl font-extrabold">{user.name}</p>}
            <p className="truncate text-muted">{user.email}</p>
            {isAdmin && (
              <span className="mt-1.5 inline-flex rounded-md bg-accent/15 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-accent">
                Amministratore
              </span>
            )}
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-ink px-4 py-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Preferiti</dt>
            <dd className="mt-1 text-2xl font-extrabold tabular-nums">{favorites.length}</dd>
          </div>
          <div className="rounded-2xl bg-ink px-4 py-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Sincronizzazione</dt>
            <dd className="mt-1 flex items-center gap-2 text-lg font-bold text-live">
              <Icon name="cloud" className="size-5" /> Attiva
            </dd>
          </div>
        </dl>
      </section>

      <nav className="mt-6 space-y-3">
        <Link
          href="/preferiti"
          className="flex items-center gap-4 rounded-2xl border border-line bg-panel/60 px-5 py-4 font-bold transition hover:border-accent"
        >
          <Icon name="star" className="size-5 text-accent" />
          Gestisci preferiti
          <Icon name="chevronRight" className="ml-auto size-5 text-muted" />
        </Link>
        {isAdmin && (
          <Link
            href="/debug"
            className="flex items-center gap-4 rounded-2xl border border-line bg-panel/60 px-5 py-4 font-bold transition hover:border-accent"
          >
            <Icon name="activity" className="size-5 text-accent" />
            Monitoraggio e debug
            <Icon name="chevronRight" className="ml-auto size-5 text-muted" />
          </Link>
        )}
        <button
          type="button"
          disabled={leaving}
          onClick={async () => {
            setLeaving(true)
            await session.logout()
            router.push('/')
          }}
          className="flex w-full items-center gap-4 rounded-2xl border border-line px-5 py-4 font-bold text-white/80 transition hover:border-red-400/60 hover:text-red-300 disabled:opacity-60"
        >
          <Icon name="logout" className="size-5" />
          Esci
        </button>
      </nav>
    </main>
  )
}
