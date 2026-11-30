'use client'

import Link from 'next/link'
import { lite, stopHref, titleCase, type LiteRoute, type RouteInfo } from '@/lib/atm'
import { loadRoutes, loadStops, useData } from '@/lib/client-data'
import { useFavorites, type Favorite } from '@/lib/favorites'
import { Icon } from '@/components/Icon'
import { RealtimeNotice, StopArrivals } from '@/components/StopArrivals'
import { AccountButton, GuestSyncBanner } from '@/components/AccountButton'

function FavoriteCard({ fav, routes }: { fav: Favorite; routes: LiteRoute[] }) {
  return (
    <article className="rounded-[28px] border-2 border-line bg-panel/60 px-6 pb-5 pt-6 sm:px-8">
      <Link href={stopHref(fav.stopId)} className="group -mx-2 flex items-start gap-3 rounded-2xl px-2 py-1">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-[26px] font-extrabold tracking-wide">{titleCase(fav.name)}</h2>
          {fav.dest && (
            <p className="mt-0.5 truncate text-sm text-muted">
              Fermata {fav.stopId} · verso {titleCase(fav.dest)}
            </p>
          )}
        </div>
        <Icon
          name="chevronRight"
          className="mt-1.5 size-8 shrink-0 text-accent transition group-hover:translate-x-1"
          strokeWidth={2.4}
        />
      </Link>
      <div className="mt-5">
        <StopArrivals stopId={fav.stopId} routes={routes} />
      </div>
    </article>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center">
      <div className="relative grid size-28 place-items-center rounded-full border-2 border-line">
        <div className="absolute inset-3 rounded-full border border-dashed border-line" />
        <Icon name="star" className="size-12 text-accent" strokeWidth={1.8} />
      </div>
      <h2 className="mt-8 text-2xl font-extrabold">Nessun preferito</h2>
      <p className="mt-3 max-w-sm text-muted">
        Cerca una fermata o sfoglia le linee e tocca la stella: i prossimi passaggi appariranno qui a
        colpo d&apos;occhio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/cerca"
          className="inline-flex h-12 items-center gap-2 rounded-2xl bg-accent px-6 text-lg font-bold text-ink transition hover:bg-accent-soft"
        >
          <Icon name="search" className="size-5" strokeWidth={2.4} />
          Cerca fermata
        </Link>
        <Link
          href="/linee"
          className="inline-flex h-12 items-center gap-2 rounded-2xl border-2 border-line px-6 text-lg font-bold transition hover:border-accent"
        >
          <Icon name="lines" className="size-5" strokeWidth={2.4} />
          Sfoglia linee
        </Link>
      </div>
    </div>
  )
}

export function HomeView() {
  const favs = useFavorites()
  const routes = useData(loadRoutes, 'routes')
  const stops = useData(loadStops, 'stops')
  const routeById = new Map<string, RouteInfo>(routes.data?.map((r) => [r.id, r]) ?? [])
  const stopById = new Map(stops.data?.map((s) => [s.id, s]) ?? [])
  const ready = favs !== null && routes.data && stops.data

  return (
    <div className="min-h-screen pb-36">
      <header className="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-2xl items-center justify-between gap-3 px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-ink">
              <Icon name="signal" className="size-6" strokeWidth={2.4} />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[21px] font-semibold tracking-wide">Tutti i preferiti</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">ATM · Milano</p>
            </div>
          </div>
          <nav className="flex shrink-0 items-center">
            <Link
              href="/linee"
              aria-label="Linee"
              className="grid size-11 place-items-center rounded-full text-white/85 transition hover:bg-white/5 hover:text-accent"
            >
              <Icon name="lines" className="size-6" />
            </Link>
            <Link
              href="/cerca"
              aria-label="Cerca"
              className="grid size-11 place-items-center rounded-full text-white/85 transition hover:bg-white/5 hover:text-accent"
            >
              <Icon name="search" className="size-6" />
            </Link>
            <AccountButton />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-6 sm:px-5">
        {!ready ? (
          <div className="space-y-6" aria-busy="true">
            {[0, 1].map((i) => (
              <div key={i} className="h-72 animate-pulse rounded-[28px] border-2 border-line bg-panel/60" />
            ))}
          </div>
        ) : favs.length === 0 ? (
          <>
            <GuestSyncBanner />
            <EmptyState />
          </>
        ) : (
          <div className="space-y-6">
            <GuestSyncBanner />
            <RealtimeNotice />
            {favs.map((fav) => {
              const stop = stopById.get(fav.stopId)
              const ids = fav.routes.length ? fav.routes : (stop?.r ?? [])
              const list = ids.flatMap((id) => {
                const r = routeById.get(id)
                return r ? [lite(r)] : []
              })
              return <FavoriteCard key={fav.stopId} fav={fav} routes={list} />
            })}
          </div>
        )}
      </main>

      {ready && favs.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-ink via-ink/95 to-transparent pb-6 pt-10">
          <div className="mx-auto max-w-2xl px-4 sm:px-5">
            <Link
              href="/preferiti"
              className="flex h-[68px] items-center justify-center rounded-[20px] bg-accent text-[22px] font-bold tracking-wide text-ink shadow-[0_10px_40px_-10px] shadow-accent/50 transition hover:bg-accent-soft"
            >
              Gestisci preferiti
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
