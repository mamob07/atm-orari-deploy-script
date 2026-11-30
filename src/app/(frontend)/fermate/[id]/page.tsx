import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { lite, titleCase } from '@/lib/atm'
import { getDataset, getRouteMap, getStop, safeDecode } from '@/lib/gtfs-server'
import { FavoriteStar } from '@/components/FavoriteStar'
import { TopBar } from '@/components/TopBar'
import { StopView } from './StopView'

type Props = { params: Promise<{ id: string }> }

// Stop pages are rendered on first visit and then served statically.
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const stop = await getStop(safeDecode((await params).id))
  return { title: stop ? `${titleCase(stop.n)} · ATM Orari` : 'Fermata · ATM Orari' }
}

export default async function StopPage({ params }: Props) {
  const stop = await getStop(safeDecode((await params).id))
  if (!stop) notFound()
  const [routeById, dataset] = await Promise.all([getRouteMap(), getDataset()])
  const feed = { version: dataset.feedVersion, validTo: dataset.validTo }
  const routes = stop.r.flatMap((id) => {
    const r = routeById.get(id)
    return r ? [lite(r)] : []
  })

  return (
    <div className="min-h-screen pb-16">
      <TopBar title="Fermata" back="/" right={<FavoriteStar stop={stop} />} />
      <Suspense>
        <StopView stop={stop} routes={routes} feed={feed} />
      </Suspense>
    </div>
  )
}
