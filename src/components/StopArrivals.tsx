'use client'

import {
  clock,
  isNightLine,
  mainDest,
  nextDepartures,
  sameLine,
  titleCase,
  type LiteRoute,
  type LiveLine,
  type Upcoming,
} from '@/lib/atm'
import { loadTimetable, useArrivals, useData, useNow, useRealtimeHealth } from '@/lib/client-data'
import { useState } from 'react'
import { Icon } from './Icon'
import { LineBadge } from './LineBadge'

type Row = {
  route: LiteRoute
  dest: string
  upcoming: Upcoming[]
  live?: LiveLine
}

function scheduledText(up: Upcoming | undefined, route: LiteRoute) {
  if (!up) return isNightLine(route) ? 'notturna' : 'nessuna corsa'
  if (up.wait <= 0) return 'in partenza'
  if (up.wait < 60) return `tra ${up.wait} min`
  if (up.wait > 180 && isNightLine(route)) return 'notturna'
  // Past 04:00 of the next calendar day it is clearly "tomorrow"
  if (up.at >= 1440 + 240) return `domani ${clock(up.at)}`
  return `alle ${clock(up.at)}`
}

export function ArrivalRow({ row, liveStatus }: { row: Row; liveStatus: string }) {
  const { route, dest, upcoming, live } = row
  const hasLive = liveStatus === 'live' && live?.wait
  const later = upcoming.slice(hasLive ? 0 : 1, hasLive ? 2 : 3)
  return (
    <li className="flex items-center gap-4 py-4 first:pt-3 last:pb-1">
      <div className="w-[104px] shrink-0">
        <LineBadge route={route} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[17px] leading-snug">
          <span className="text-white/70">per </span>
          <span className="font-bold">{dest ? titleCase(dest) : titleCase(route.d)}</span>
        </p>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-[19px] font-bold leading-tight text-white/90">
          {hasLive ? live!.wait : scheduledText(upcoming[0], route)}
          {hasLive ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-live">
              <span className="size-1.5 animate-pulse rounded-full bg-live" />
              tempo reale
            </span>
          ) : upcoming[0] ? (
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted"
              title={upcoming[0].estimated ? 'Data oltre il periodo coperto dal feed ufficiale: orario stimato' : 'Orario programmato ufficiale per oggi'}
            >
              <Icon name="clock" className="size-3.5" />
              {upcoming[0].estimated ? 'stimato' : 'programmato'}
            </span>
          ) : null}
        </p>
        {later.length > 0 && upcoming[0] && upcoming[0].wait < 180 && (
          <p className="mt-1 text-sm tabular-nums text-muted">
            {hasLive ? 'orario: ' : 'poi '}
            {later.map((u) => clock(u.at)).join(' · ')}
          </p>
        )}
      </div>
      {live && live.bulletins > 0 && (
        <span
          title="Avvisi di servizio attivi"
          className="grid size-10 shrink-0 place-items-center rounded-lg bg-warn text-ink"
        >
          <Icon name="alert" className="size-6" />
        </span>
      )}
    </li>
  )
}

export function StopArrivals({
  stopId,
  routes,
}: {
  stopId: string
  routes: LiteRoute[]
}) {
  const [now, tick] = useNow()
  const tt = useData(() => loadTimetable(stopId), stopId)
  const live = useArrivals(stopId)

  const rows: Row[] = routes
    .map((route) => {
      const rt = tt.data?.r?.[route.id]
      const upcoming = rt && tt.data ? nextDepartures(rt, tt.data, now, 3) : []
      const destIdx = upcoming[0]?.dest ?? (rt ? mainDest(rt) : 0)
      return {
        route,
        upcoming,
        dest: rt?.dest[destIdx] ?? '',
        live: live.lines.find((l) => sameLine(l, route)),
      }
    })
    .sort((a, b) => (a.upcoming[0]?.at ?? 1e9) - (b.upcoming[0]?.at ?? 1e9))

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-bold tracking-wide text-white/85">Prossimi arrivi</h3>
        <button
          type="button"
          onClick={() => {
            tick()
            void live.refresh()
          }}
          className="inline-flex items-center gap-2 rounded-full py-1 text-lg font-bold text-accent transition hover:text-accent-soft"
        >
          <span className="underline decoration-2 underline-offset-4">Aggiorna</span>
          <Icon
            name="refresh"
            className={`size-7 ${live.refreshing ? 'animate-spin' : ''}`}
            strokeWidth={2.2}
          />
        </button>
      </div>

      {tt.error ? (
        <p className="py-6 text-muted">Orari non disponibili per questa fermata.</p>
      ) : !tt.data ? (
        <ul className="mt-2 space-y-3 py-2" aria-busy="true">
          {routes.slice(0, 3).map((r) => (
            <li key={r.id} className="flex items-center gap-4">
              <div className="h-11 w-24 animate-pulse rounded-2xl bg-white/5" />
              <div className="h-10 flex-1 animate-pulse rounded-xl bg-white/5" />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="divide-y divide-line">
          {rows.map((row) => (
            <ArrivalRow key={row.route.id} row={row} liveStatus={live.status} />
          ))}
        </ul>
      )}

    </section>
  )
}

/** Single, dismissible notice shown when ATM real-time data cannot be reached. */
export function RealtimeNotice({ className = '' }: { className?: string }) {
  const health = useRealtimeHealth()
  const [hidden, setHidden] = useState(false)
  if (health !== 'offline' || hidden) return null
  return (
    <div className={`flex items-center gap-3 rounded-2xl border border-line bg-panel/60 px-4 py-2.5 text-sm text-muted ${className}`}>
      <Icon name="signal" className="size-4 shrink-0" />
      <span className="flex-1">Tempo reale ATM non disponibile: gli orari mostrati sono quelli programmati.</span>
      <button type="button" onClick={() => setHidden(true)} aria-label="Chiudi avviso" className="text-muted hover:text-white">
        <Icon name="close" className="size-4" />
      </button>
    </div>
  )
}
