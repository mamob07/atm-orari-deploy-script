'use client'

import { useFormStatus } from 'react-dom'
import { Icon } from '@/components/Icon'

export function SubmitButton({ children, variant = 'primary' }: { children: React.ReactNode; variant?: 'primary' | 'ghost' }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold transition disabled:opacity-60 ${
        variant === 'primary'
          ? 'bg-accent text-ink hover:bg-accent-soft'
          : 'border-2 border-line text-white hover:border-accent'
      }`}
    >
      <Icon name="refresh" className={`size-4 ${pending ? 'animate-spin' : ''}`} strokeWidth={2.4} />
      {pending ? 'In corso…' : children}
    </button>
  )
}
