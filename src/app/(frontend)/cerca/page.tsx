import type { Metadata } from 'next'
import { TopBar } from '@/components/TopBar'
import { SearchView } from './SearchView'

export const metadata: Metadata = { title: 'Cerca · ATM Orari' }

export default function SearchPage() {
  return (
    <div className="min-h-screen pb-16">
      <TopBar title="Cerca" back="/" />
      <SearchView />
    </div>
  )
}
