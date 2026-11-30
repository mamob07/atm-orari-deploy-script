'use client'

import Link from 'next/link'
import { titleCase, type RouteInfo } from '@/lib/atm'
import { loadRoutes, loadStops, useData } from '@/lib/client-data'
import { favorites, useFavorites } from '@/lib/favorites'
import { Icon } from '@/components/Icon'
import { LineBadge } from '@/components/LineBadge'
import { GuestSyncBanner } from '@/components/AccountButton'

export function ManageView() {
  const favs = useFavorites()
  const routes = useData(loadRoutes, 'routes')
  const stops = useData(loadStops, 'stops')
  const routeById = new Map<string, RouteInfo>(routes.data?.map((r) => [r.id, r]) ?? [])
  const stopById = new Map(stops.data?.map((s) => [s.id, s]) ?? [])

  if (favs === null || !routes.data || !stops.data)
    return <div className="mx-auto mt-6 h-64 max-w-2xl animate-pulse rounded-[28px] bg-white/5 px-4" />

  return (
    <main className="mx-auto max-w-2xl px-4 pt-6 sm:px-5">
      <p className="px-2 text-muted">
        Riordina le fermate e scegli quali linee vedere in ciascuna card.
      </p>
      <GuestSyncBanner className="mt-5" />

      {favs.length === 0 && (
        <p className="mt-8 rounded-[24px] border-2 border-dashed border-line px-6 py-10 text-center text-muted">
          Non hai ancora fermate preferite.
        </p>
      )}

      <ul className="mt-6 space-y-4">
        {favs.map((fav, i) => {
          const stop = stopById.get(fav.stopId)
          const all = stop?.r ?? []
          const selected = fav.routes.length ? fav.routes : all
          return (
            <li key={fav.stopId} className="rounded-[24px] border-2 border-line bg-panel/60 p-5">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xl font-extrabold">{titleCase(fav.name)}</p>
                  <p className="truncate text-sm text-muted">
                    Fermata {fav.stopId}
                    {fav.dest && ` · verso ${titleCase(fav.dest)}`}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    aria-label="Sposta su"
                    disabled={i === 0}
                    onClick={() => favorites.move(fav.stopId, -1)}
                    className="grid size-10 place-items-center rounded-full text-white/80 transition hover:bg-white/5 disabled:opacity-25"
                  >
                    <Icon name="up" className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Sposta giù"
                    disabled={i === favs.length - 1}
                    onClick={() => favorites.move(fav.stopId, 1)}
                    className="grid size-10 place-items-center rounded-full text-white/80 transition hover:bg-white/5 disabled:opacity-25"
                  >
                    <Icon name="down" className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Rimuovi"
                    onClick={() => favorites.remove(fav.stopId)}
                    className="grid size-10 place-items-center rounded-full text-white/60 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Icon name="trash" className="size-5" />
                  </button>
                </div>
              </div>
              {all.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {all.map((id) => {
                    const r = routeById.get(id)
                    if (!r) return null
                    const on = selected.includes(id)
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => favorites.toggleRoute(fav.stopId, id, all)}
                        className={`relative rounded-[14px] p-0.5 transition ${on ? '' : 'opacity-35 grayscale hover:opacity-70'}`}
                      >
                        <LineBadge route={r} size="sm" />
                        {on && (
                          <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-live text-ink">
                            <Icon name="check" className="size-3" strokeWidth={3.5} />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <Link
        href="/cerca"
        className="mt-6 flex h-16 items-center justify-center gap-2 rounded-[20px] border-2 border-dashed border-line text-lg font-bold text-accent transition hover:border-accent"
      >
        <Icon name="plus" className="size-5" strokeWidth={2.6} />
        Aggiungi fermata
      </Link>
    </main>
  )
}
