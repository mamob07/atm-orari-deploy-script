import type { Metadata } from 'next'
import { TopBar } from '@/components/TopBar'
import { AccountView } from './AccountView'

export const metadata: Metadata = { title: 'Account · ATM Orari' }

export default function AccountPage() {
  return (
    <div className="min-h-screen pb-16">
      <TopBar title="Account" back="/" />
      <AccountView />
    </div>
  )
}
