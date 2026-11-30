'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { lineLabel, normalize, stopHref, titleCase, type RouteInfo, type StopInfo } from '@/lib/atm'
import { loadRoutes, loadStops, useData } from '@/lib/client-data'
import { FavoriteStar } from '@/components/FavoriteStar'
import { Icon } from '@/components/Icon'
import { LineBadge } from '@/components/LineBadge'

function distanceM(a: { la: number; lo: number }, b: { la: number; lo: number }) {
  const R = 6371000
  const toRad = (x: number) => (x * Math.PI) / 180
  const dLa = toRad(b.la - a.la)
  const dLo = toRad(b.lo - a.lo)
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(toRad(a.la)) * Math.cos(toRad(b.la)) * Math.sin(dLo / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

function StopRow({
  stop,
  routeById,
  extra,
}: {
  stop: StopInfo
  routeById: Map<string, RouteInfo>
  extra?: string
}) {
  const lines = stop.r.flatMap((id) => routeById.get(id) ?? [])
  return (
    <li className="flex items-center gap-2 py-1">
      <Link
        href={stopHref(stop.id)}
        className="group flex min-w-0 flex-1 items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-white/[0.04]"
      >
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-bold">{titleCase(stop.n)}</p>
          <p className="truncate text-sm text-muted">
            {extra && <span className="font-semibold text-accent">{extra} · </span>}
            verso {titleCase(stop.h)} · {stop.id}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {lines.slice(0, 7).map((r) => (
              <LineBadge key={r.id} route={r} size="sm" />
            ))}
            {lines.length > 7 && (
              <span className="inline-flex h-7 items-center rounded-lg bg-white/5 px-2 text-sm font-bold text-muted">
                +{lines.length - 7}
              </span>
            )}
          </div>
        </div>
        <Icon name="chevronRight" className="size-6 shrink-0 text-accent opacity-60 transition group-hover:opacity-100" />
      </Link>
      <FavoriteStar stop={stop} />
    </li>
  )
}

export function SearchView() {
  const [query, setQuery] = useState('')
  const [here, setHere] = useState<{ la: number; lo: number } | null>(null)
  const [geoState, setGeoState] = useState<'idle' | 'loading' | 'error'>('idle')
  const stops = useData(loadStops, 'stops')
  const routes = useData(loadRoutes, 'routes')
  const routeById = useMemo(() => new Map(routes.data?.map((r) => [r.id, r]) ?? []), [routes.data])
  const index = useMemo(
    () => stops.data?.map((s) => ({ s, key: `${normalize(s.n)} ${s.id.toLowerCase()}` })) ?? [],
    [stops.data],
  )

  const q = normalize(query)
  const tokens = q.split(' ').filter(Boolean)
  const stopResults = q
    ? index
        .filter(({ key }) => tokens.every((t) => key.includes(t)))
        .sort((a, b) => Number(b.key.startsWith(q)) - Number(a.key.startsWith(q)) || a.key.localeCompare(b.key))
        .slice(0, 40)
        .map(({ s }) => s)
    : []
  const compact = q.replace(/ /g, '')
  const lineResults =
    compact && compact.length <= 5
      ? (routes.data ?? [])
          .filter((r) => {
            const label = lineLabel(r).toLowerCase()
            return label === compact || r.n.toLowerCase().startsWith(compact) || label.startsWith(compact)
          })
          .slice(0, 12)
      : []
  const nearby =
    here && stops.data
      ? stops.data
          .map((s) => ({ s, d: distanceM(here, s) }))
          .sort((a, b) => a.d - b.d)
          .slice(0, 12)
      : []

  const locate = () => {
    if (!navigator.geolocation) return setGeoState('error')
    setGeoState('loading')
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setHere({ la: p.coords.latitude, lo: p.coords.longitude })
        setGeoState('idle')
      },
      () => setGeoState('error'),
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  return (
    <main className="mx-auto max-w-2xl px-4 pt-6 sm:px-5">
      <label className="flex h-16 items-center gap-3 rounded-[20px] border-2 border-line bg-panel px-5 transition focus-within:border-accent">
        <Icon name="search" className="size-6 shrink-0 text-muted" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Fermata, via, codice o linea"
          className="h-full min-w-0 flex-1 bg-transparent text-lg font-semibold outline-none placeholder:font-medium placeholder:text-muted"
          aria-label="Cerca fermata o linea"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} aria-label="Cancella" className="text-muted hover:text-white">
            <Icon name="close" className="size-5" />
          </button>
        )}
      </label>

      {!stops.data && !stops.error && <div className="mt-6 h-40 animate-pulse rounded-3xl bg-white/5" />}

      {lineResults.length > 0 && (
        <section className="mt-8">
          <h2 className="px-2 text-sm font-bold uppercase tracking-[0.18em] text-muted">Linee</h2>
          <div className="mt-3 flex flex-wrap gap-2 px-1">
            {lineResults.map((r) => (
              <Link
                key={r.id}
                href={`/linee/${encodeURIComponent(r.id)}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-panel/60 py-2 pl-2 pr-4 transition hover:border-accent"
              >
                <LineBadge route={r} size="sm" />
                <span className="max-w-[14rem] truncate text-sm font-semibold text-white/80">{titleCase(r.d)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {q ? (
        <section className="mt-8">
          <h2 className="px-2 text-sm font-bold uppercase tracking-[0.18em] text-muted">
            Fermate {stopResults.length > 0 && `· ${stopResults.length}${stopResults.length === 40 ? '+' : ''}`}
          </h2>
          {stopResults.length === 0 && stops.data ? (
            <p className="px-2 py-8 text-muted">Nessuna fermata trovata per &laquo;{query}&raquo;.</p>
          ) : (
            <ul className="mt-2 divide-y divide-line/60">
              {stopResults.map((s) => (
                <StopRow key={s.id} stop={s} routeById={routeById} />
              ))}
            </ul>
          )}
        </section>
      ) : (
        <section className="mt-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={locate}
              className="flex items-center gap-4 rounded-[22px] border-2 border-line bg-panel/60 p-5 text-left transition hover:border-accent"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent">
                <Icon name="pin" className={`size-6 ${geoState === 'loading' ? 'animate-pulse' : ''}`} />
              </span>
              <span>
                <span className="block text-lg font-bold">Fermate vicine</span>
                <span className="block text-sm text-muted">
                  {geoState === 'error' ? 'Posizione non disponibile' : 'Usa la tua posizione'}
                </span>
              </span>
            </button>
            <Link
              href="/linee"
              className="flex items-center gap-4 rounded-[22px] border-2 border-line bg-panel/60 p-5 transition hover:border-accent"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent">
                <Icon name="lines" className="size-6" />
              </span>
              <span>
                <span className="block text-lg font-bold">Tutte le linee</span>
                <span className="block text-sm text-muted">Metro, tram e autobus</span>
              </span>
            </Link>
          </div>
          {nearby.length > 0 && (
            <>
              <h2 className="mt-8 px-2 text-sm font-bold uppercase tracking-[0.18em] text-muted">Vicino a te</h2>
              <ul className="mt-2 divide-y divide-line/60">
                {nearby.map(({ s, d }) => (
                  <StopRow
                    key={s.id}
                    stop={s}
                    routeById={routeById}
                    extra={d < 1000 ? `${Math.round(d / 10) * 10} m` : `${(d / 1000).toFixed(1)} km`}
                  />
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </main>
  )
}
