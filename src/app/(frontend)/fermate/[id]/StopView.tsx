'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import {
  departuresOn,
  lineLabel,
  pad,
  romeDay,
  romeParts,
  serviceFor,
  titleCase,
  type LiteRoute,
  type StopInfo,
} from '@/lib/atm'
import { loadTimetable, useArrivals, useData, useNow } from '@/lib/client-data'
import { favorites, useFavorites } from '@/lib/favorites'
import { Icon } from '@/components/Icon'
import { LineBadge } from '@/components/LineBadge'
import { RealtimeNotice, StopArrivals } from '@/components/StopArrivals'

const LETTERS = 'abcdefghij'
const WEEKDAY = new Intl.DateTimeFormat('it-IT', { weekday: 'short', timeZone: 'UTC' })
const DAYMONTH = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'numeric', timeZone: 'UTC' })

function Timetable({ stopId, routes }: { stopId: string; routes: LiteRoute[] }) {
  const params = useSearchParams()
  const [now] = useNow(30000)
  const tt = useData(() => loadTimetable(stopId), stopId)
  const initial = routes.find((r) => r.id === params.get('linea'))?.id ?? routes[0]?.id
  const [routeId, setRouteId] = useState(initial)
  const [dayOffset, setDayOffset] = useState(0)
  const rt = routeId ? tt.data?.r?.[routeId] : undefined
  const route = routes.find((r) => r.id === routeId)
  const nowMin = romeParts(now).minutes
  const isToday = dayOffset === 0

  const days = Array.from({ length: 7 }, (_, i) => {
    const date = romeDay(now, i)
    return {
      i,
      date,
      label: i === 0 ? 'Oggi' : i === 1 ? 'Domani' : WEEKDAY.format(date),
      sub: DAYMONTH.format(date),
      service: tt.data ? serviceFor(tt.data.days, date) : null,
    }
  })
  const selected = days[dayOffset]
  const deps = rt && tt.data && selected.service ? departuresOn(rt, tt.data.p, selected.service.group) : []
  const nextIdx = isToday ? deps.findIndex(([t]) => t >= nowMin) : -1
  const hours = new Map<number, { t: number; d: number; i: number }[]>()
  deps.forEach(([t, d], i) => {
    const h = Math.floor(t / 60)
    if (!hours.has(h)) hours.set(h, [])
    hours.get(h)!.push({ t, d, i })
  })
  const multiDest = (rt?.dest.length ?? 0) > 1
  const lastFeedDate = tt.data?.days.dates.at(-1)

  return (
    <section className="rounded-[28px] border-2 border-line bg-panel/60 px-5 py-6 sm:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold tracking-wide text-white/85">Tabella oraria</h3>
          <p className="mt-1 text-sm text-muted">Orari ufficiali di partenza da questa fermata, giorno per giorno</p>
        </div>
      </div>

      {routes.length > 1 && (
        <div className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Linea">
          {routes.map((r) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={r.id === routeId}
              onClick={() => setRouteId(r.id)}
              className={`rounded-[18px] p-1 transition ${
                r.id === routeId ? 'bg-accent/15 ring-2 ring-accent' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <LineBadge route={r} size="sm" />
            </button>
          ))}
        </div>
      )}

      <div className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Giorno">
        {days.map((d) => (
          <button
            key={d.i}
            type="button"
            role="tab"
            aria-selected={d.i === dayOffset}
            onClick={() => setDayOffset(d.i)}
            className={`flex min-w-[76px] shrink-0 flex-col items-center rounded-2xl px-3 py-2 transition ${
              d.i === dayOffset ? 'bg-accent text-ink' : 'bg-ink text-muted hover:text-white'
            }`}
          >
            <span className="text-[15px] font-bold capitalize">{d.label}</span>
            <span className={`text-xs tabular-nums ${d.i === dayOffset ? 'text-ink/70' : 'text-muted'}`}>
              {d.sub}
              {d.service?.estimated ? ' *' : ''}
            </span>
          </button>
        ))}
      </div>
      {selected.service?.estimated && lastFeedDate && (
        <p className="mt-3 text-xs leading-relaxed text-muted">
          * Orario stimato: il feed ufficiale copre fino al {lastFeedDate.slice(6, 8)}/{lastFeedDate.slice(4, 6)}. Per
          questa data usiamo l&apos;ultimo {selected.date.getUTCDay() === 0 ? 'festivo' : 'giorno con lo stesso calendario'} disponibile;
          si aggiornerà automaticamente con il prossimo feed.
        </p>
      )}

      {route && rt && (
        <div className="mt-5 space-y-1 text-[15px]">
          {rt.dest.map((d, i) => (
            <p key={d} className="flex items-baseline gap-2">
              {multiDest && (
                <span className="w-4 text-center text-xs font-bold uppercase text-accent">{LETTERS[i]}</span>
              )}
              <span className="text-white/70">{lineLabel(route)} per</span>
              <span className="font-bold">{titleCase(d)}</span>
            </p>
          ))}
        </div>
      )}

      <div className="mt-5">
        {tt.error ? (
          <p className="py-6 text-muted">Tabella oraria non disponibile.</p>
        ) : !tt.data ? (
          <div className="h-64 animate-pulse rounded-2xl bg-white/5" />
        ) : deps.length === 0 ? (
          <p className="rounded-2xl bg-ink px-5 py-8 text-center text-muted">
            Nessuna corsa {isToday ? 'oggi' : `${selected.label.toLowerCase()} ${selected.sub}`}.
          </p>
        ) : (
          <div className="divide-y divide-line/70 border-y border-line/70">
            {[...hours].map(([h, list]) => {
              const current = isToday && h === Math.floor(nowMin / 60)
              return (
                <div
                  key={h}
                  className={`grid grid-cols-[3.25rem_1fr] items-start gap-3 py-2.5 ${current ? 'bg-accent/[0.06]' : ''}`}
                >
                  <span
                    className={`pl-2 pt-0.5 text-lg font-extrabold tabular-nums ${current ? 'text-accent' : 'text-white'}`}
                  >
                    {pad(h % 24)}
                  </span>
                  <div className="flex flex-wrap gap-x-1 gap-y-1">
                    {list.map(({ t, d, i }) => {
                      const past = isToday && nextIdx >= 0 ? i < nextIdx : isToday && nextIdx < 0
                      const next = i === nextIdx
                      return (
                        <span
                          key={i}
                          className={`rounded-lg px-1.5 py-0.5 text-[17px] tabular-nums ${
                            next
                              ? 'bg-accent font-extrabold text-ink'
                              : past
                                ? 'text-white/30'
                                : 'font-semibold text-white/90'
                          }`}
                        >
                          {pad(t % 60)}
                          {multiDest && <sup className="ml-px text-[10px] font-bold">{LETTERS[d]}</sup>}
                        </span>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

function FavoriteLines({ stop, routes }: { stop: StopInfo; routes: LiteRoute[] }) {
  const favs = useFavorites()
  const fav = favs?.find((f) => f.stopId === stop.id)
  if (!fav || routes.length < 2) return null
  const selected = fav.routes.length ? fav.routes : stop.r
  return (
    <div className="mt-6 rounded-2xl border border-dashed border-line px-4 py-4">
      <p className="text-sm font-semibold text-muted">Linee mostrate nei preferiti</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {routes.map((r) => {
          const on = selected.includes(r.id)
          return (
            <button
              key={r.id}
              type="button"
              aria-pressed={on}
              onClick={() => favorites.toggleRoute(stop.id, r.id, stop.r)}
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
    </div>
  )
}

function BookletLink({ bookletUrl }: { bookletUrl: string | null }) {
  if (!bookletUrl) return null
  return (
    <div className="mt-6 rounded-2xl border-2 border-line bg-panel/60 px-5 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <Icon name="file-text" className="size-6 shrink-0 text-accent" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white">Orario ufficiale in PDF</p>
          <p className="mt-0.5 text-sm text-muted truncate">Scarica la tabella oraria completa per questa fermata</p>
        </div>
        <a
          href={bookletUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-ink transition hover:bg-accent-soft shrink-0"
        >
          <Icon name="download" className="size-4" />
          <span>Scarica PDF</span>
        </a>
      </div>
    </div>
  )
}

export function StopView({
  stop,
  routes,
  feed,
}: {
  stop: StopInfo
  routes: LiteRoute[]
  feed: { version: string; validTo: string }
}) {
  const { bookletUrl } = useArrivals(stop.id)

  return (
    <main className="mx-auto max-w-2xl px-4 pt-6 sm:px-5">
      <div className="px-2">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Fermata {stop.id}</p>
        <h2 className="mt-2 text-[34px] font-extrabold leading-tight tracking-wide">{titleCase(stop.n)}</h2>
        {stop.h && <p className="mt-1 text-muted">verso {titleCase(stop.h)}</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          {routes.map((r) => (
            <Link key={r.id} href={`/linee/${encodeURIComponent(r.id)}`} className="transition hover:opacity-80">
              <LineBadge route={r} size="sm" />
            </Link>
          ))}
        </div>
        <FavoriteLines stop={stop} routes={routes} />
      </div>

      <RealtimeNotice className="mt-8" />
      <div className="mt-4 rounded-[28px] border-2 border-line bg-panel/60 px-6 pb-5 pt-6 sm:px-8">
        <StopArrivals stopId={stop.id} routes={routes} />
      </div>

      <div className="mt-6">
        <Timetable stopId={stop.id} routes={routes} />
      </div>

      <BookletLink bookletUrl={bookletUrl} />

      <p className="mt-8 px-2 text-xs leading-relaxed text-muted">
        Orari programmati dal feed GTFS ufficiale ATM/AMAT (Comune di Milano, licenza CC BY 4.0)
        {feed.version && `, versione ${feed.version}`}
        {feed.validTo && `, valido fino al ${feed.validTo}`}. Tempo reale da ATM GiroMilano quando
        disponibile.
      </p>
    </main>
  )
}
