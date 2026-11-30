import type { Metadata } from 'next'
import { HomeView } from './HomeView'

export const metadata: Metadata = {
  title: 'Preferiti · ATM Orari',
}

export default function HomePage() {
  return <HomeView />
}
