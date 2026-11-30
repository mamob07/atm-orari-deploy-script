import type { Metadata } from 'next'
import { TopBar } from '@/components/TopBar'
import { ManageView } from './ManageView'

export const metadata: Metadata = { title: 'Gestisci preferiti · ATM Orari' }

export default function ManagePage() {
  return (
    <div className="min-h-screen pb-16">
      <TopBar title="Gestisci preferiti" back="/" />
      <ManageView />
    </div>
  )
}
