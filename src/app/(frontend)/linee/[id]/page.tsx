import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { lineKind, lineLabel, lite, titleCase } from '@/lib/atm'
import { getRouteMap, getRoutes, getStops, safeDecode } from '@/lib/gtfs-server'
import { LineBadge } from '@/components/LineBadge'
import { TopBar } from '@/components/TopBar'
import { DirectionView, type DirectionData } from './DirectionView'

type Props = { params: Promise<{ id: string }> }

// Lines added by a later import are rendered on first visit
export async function generateStaticParams() {
  try {
    return (await getRoutes()).map((r) => ({ id: r.id }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = (await getRouteMap()).get(safeDecode((await params).id))
  return { title: route ? `Linea ${lineLabel(route)} · ATM Orari` : 'Linea · ATM Orari' }
}

const KIND = { metro: 'Metropolitana', tram: 'Tram', bus: 'Autobus' }

export default async function LinePage({ params }: Props) {
  const [routeById, stops] = await Promise.all([getRouteMap(), getStops()])
  const route = routeById.get(safeDecode((await params).id))
  if (!route) notFound()
  const stopById = new Map(stops.map((s) => [s.id, s]))

  const dirs: DirectionData[] = route.dirs.map((d) => {
    const first = stopById.get(d.s[0])
    return {
      head: d.h,
      from: first?.n ?? '',
      stops: d.s.map((sid) => {
        const s = stopById.get(sid)
        return {
          id: sid,
          name: s?.n ?? sid,
          others: (s?.r ?? [])
            .filter((r) => r !== route.id)
            .flatMap((r) => {
              const o = routeById.get(r)
              return o ? [lite(o)] : []
            }),
        }
      }),
    }
  })

  return (
    <div className="min-h-screen pb-16">
      <TopBar title={`Linea ${lineLabel(route)}`} back="/linee" />
      <main className="mx-auto max-w-2xl px-4 pt-6 sm:px-5">
        <div className="flex items-center gap-5 px-2">
          <LineBadge route={route} size="lg" />
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{KIND[lineKind(route.t)]}</p>
            <h2 className="mt-1 text-2xl font-extrabold leading-tight">{titleCase(route.d)}</h2>
          </div>
        </div>
        <DirectionView route={lite(route)} dirs={dirs} />
      </main>
    </div>
  )
}
