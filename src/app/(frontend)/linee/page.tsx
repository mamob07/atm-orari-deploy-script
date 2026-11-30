import type { Metadata } from 'next'
import Link from 'next/link'
import { isNightLine, lineKind, titleCase, type RouteInfo } from '@/lib/atm'
import { getRoutes } from '@/lib/gtfs-server'
import { LineBadge } from '@/components/LineBadge'
import { TopBar } from '@/components/TopBar'

export const metadata: Metadata = { title: 'Linee · ATM Orari' }

function Group({ title, list }: { title: string; list: RouteInfo[] }) {
  if (!list.length) return null
  return (
    <section className="mt-10 first:mt-6">
      <h2 className="flex items-baseline gap-3 px-2 text-sm font-bold uppercase tracking-[0.18em] text-muted">
        {title}
        <span className="text-white/30">{list.length}</span>
      </h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {list.map((r) => (
          <li key={r.id}>
            <Link
              href={`/linee/${encodeURIComponent(r.id)}`}
              className="flex h-full items-center gap-4 rounded-2xl border border-line bg-panel/60 p-3 transition hover:border-accent"
            >
              <span className="w-[92px] shrink-0">
                <LineBadge route={r} />
              </span>
              <span className="line-clamp-2 text-[15px] font-semibold leading-snug text-white/80">
                {titleCase(r.d)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default async function LinesPage() {
  const routes = await getRoutes()
  const metro = routes.filter((r) => lineKind(r.t) === 'metro')
  const tram = routes.filter((r) => lineKind(r.t) === 'tram')
  const night = routes.filter((r) => lineKind(r.t) === 'bus' && isNightLine(r))
  const bus = routes.filter((r) => lineKind(r.t) === 'bus' && !isNightLine(r))
  return (
    <div className="min-h-screen pb-16">
      <TopBar title="Linee" back="/" />
      <main className="mx-auto max-w-2xl px-4 sm:px-5">
        <Group title="Metropolitana" list={metro} />
        <Group title="Tram" list={tram} />
        <Group title="Autobus" list={bus} />
        <Group title="Notturne" list={night} />
        {routes.length === 0 && (
          <p className="mt-10 rounded-[24px] border-2 border-dashed border-line px-6 py-10 text-center text-muted">
            Gli orari sono in fase di aggiornamento. Riprova tra qualche minuto.
          </p>
        )}
      </main>
    </div>
  )
}
