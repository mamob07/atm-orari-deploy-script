'use client'

import Link from 'next/link'
import { useState } from 'react'
import { lineKind, stopHref, titleCase, type LiteRoute } from '@/lib/atm'
import { useFavorites } from '@/lib/favorites'
import { Icon } from '@/components/Icon'
import { LineBadge } from '@/components/LineBadge'

export type DirectionData = {
  head: string
  from: string
  stops: { id: string; name: string; others: LiteRoute[] }[]
}

const RAIL: Record<string, string> = {
  '1': 'bg-[#e3231b]',
  '2': 'bg-[#009e4f]',
  '3': 'bg-[#f9bd00]',
  '4': 'bg-[#0067b1]',
  '5': 'bg-[#9b5aa5]',
}

export function DirectionView({ route, dirs }: { route: LiteRoute; dirs: DirectionData[] }) {
  const [idx, setIdx] = useState(0)
  const favs = useFavorites()
  const dir = dirs[idx]
  const rail = lineKind(route.t) === 'metro' ? (RAIL[route.n] ?? 'bg-accent') : 'bg-accent'
  const dupHeads = new Set(dirs.map((d) => d.head)).size < dirs.length

  if (!dir) return <p className="mt-10 text-muted">Nessun percorso disponibile.</p>

  return (
    <>
      <div className="mt-8 grid gap-2" role="tablist" aria-label="Direzione">
        {dirs.map((d, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
            className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${
              i === idx ? 'border-accent bg-accent/10' : 'border-line hover:border-white/30'
            }`}
          >
            <Icon name="chevronRight" className={`size-5 shrink-0 ${i === idx ? 'text-accent' : 'text-muted'}`} strokeWidth={2.6} />
            <span className="min-w-0">
              <span className="text-white/70">per </span>
              <span className="font-bold">{titleCase(d.head)}</span>
              {dupHeads && <span className="block truncate text-sm text-muted">da {titleCase(d.from)}</span>}
            </span>
            <span className="ml-auto shrink-0 text-sm tabular-nums text-muted">{d.stops.length} fermate</span>
          </button>
        ))}
      </div>

      <ol className="mt-8">
        {dir.stops.map((s, i) => {
          const terminal = i === 0 || i === dir.stops.length - 1
          const fav = favs?.some((f) => f.stopId === s.id)
          return (
            <li key={`${s.id}-${i}`} className="relative">
              <span
                className={`absolute left-[27px] w-1.5 ${rail} ${i === 0 ? 'top-1/2' : 'top-0'} ${
                  i === dir.stops.length - 1 ? 'bottom-1/2' : 'bottom-0'
                }`}
              />
              <Link
                href={stopHref(s.id, route.id)}
                className="group relative flex items-center gap-5 rounded-2xl py-3 pl-4 pr-3 transition hover:bg-white/[0.04]"
              >
                <span
                  className={`relative z-10 grid shrink-0 place-items-center rounded-full border-[3px] border-ink ${rail} ${
                    terminal ? 'size-8' : 'ml-1.5 mr-1.5 size-5'
                  }`}
                >
                  <span className={`rounded-full bg-ink ${terminal ? 'size-3' : 'size-1.5'}`} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`flex items-center gap-2 ${terminal ? 'text-lg font-extrabold' : 'font-semibold'}`}>
                    <span className="truncate">{titleCase(s.name)}</span>
                    {fav && <Icon name="star" filled className="size-4 shrink-0 text-accent" />}
                  </span>
                  {s.others.length > 0 && (
                    <span className="mt-1.5 flex flex-wrap gap-1">
                      {s.others.slice(0, 6).map((o) => (
                        <LineBadge key={o.id} route={o} size="sm" className="h-6! text-xs!" />
                      ))}
                      {s.others.length > 6 && (
                        <span className="inline-flex h-6 items-center rounded-lg bg-white/5 px-1.5 text-xs font-bold text-muted">
                          +{s.others.length - 6}
                        </span>
                      )}
                    </span>
                  )}
                </span>
                <Icon name="chevronRight" className="size-5 shrink-0 text-accent opacity-0 transition group-hover:opacity-100" />
              </Link>
            </li>
          )
        })}
      </ol>
    </>
  )
}
