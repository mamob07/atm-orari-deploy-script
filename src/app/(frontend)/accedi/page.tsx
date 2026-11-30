import type { Metadata } from 'next'
import { TopBar } from '@/components/TopBar'
import { AuthForm } from './AuthForm'

export const metadata: Metadata = { title: 'Accedi · ATM Orari' }

export default function LoginPage() {
  return (
    <div className="min-h-screen pb-16">
      <TopBar title="Account" back="/" />
      <AuthForm />
    </div>
  )
}
