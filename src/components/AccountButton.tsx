'use client'

import Link from 'next/link'
import { useSession } from '@/lib/favorites'
import { Icon } from './Icon'

export function AccountButton() {
  const { status, user } = useSession()
  const initial = (user?.name || user?.email || '?').trim().charAt(0).toUpperCase()
  return (
    <Link
      href={status === 'user' ? '/account' : '/accedi'}
      aria-label={status === 'user' ? 'Il tuo account' : 'Accedi'}
      className="grid size-11 place-items-center rounded-full text-white/85 transition hover:bg-white/5 hover:text-accent"
    >
      {status === 'user' ? (
        <span className="grid size-9 place-items-center rounded-full bg-accent text-base font-extrabold text-ink">
          {initial}
        </span>
      ) : (
        <Icon name="user" className="size-6" />
      )}
    </Link>
  )
}

/** Invites guests to sign in so favourites follow them across devices. */
export function GuestSyncBanner({ className = '' }: { className?: string }) {
  const { status, syncError } = useSession()
  if (syncError) {
    return (
      <p className={`flex items-start gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200 ${className}`}>
        <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
        {syncError}
      </p>
    )
  }
  if (status !== 'guest') return null
  return (
    <Link
      href="/accedi"
      className={`group flex items-center gap-4 rounded-2xl border border-line bg-panel/60 px-4 py-3 transition hover:border-accent ${className}`}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
        <Icon name="cloud" className="size-5" />
      </span>
      <span className="min-w-0 flex-1 text-sm leading-snug">
        <span className="block font-bold">Salva i preferiti nel tuo account</span>
        <span className="block text-muted">Accedi per ritrovarli su ogni dispositivo.</span>
      </span>
      <Icon name="chevronRight" className="size-5 shrink-0 text-accent transition group-hover:translate-x-0.5" />
    </Link>
  )
}
