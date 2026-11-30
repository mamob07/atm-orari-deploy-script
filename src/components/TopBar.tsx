import Link from 'next/link'
import type { ReactNode } from 'react'
import { Icon } from './Icon'

export function TopBar({
  title,
  back,
  right,
}: {
  title: string
  back?: string
  right?: ReactNode
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto grid h-[72px] max-w-2xl grid-cols-[56px_1fr_56px] items-center px-3">
        {back ? (
          <Link
            href={back}
            aria-label="Indietro"
            className="grid size-12 place-items-center rounded-full text-accent transition hover:bg-white/5"
          >
            <Icon name="chevronLeft" className="size-8" strokeWidth={2.4} />
          </Link>
        ) : (
          <span />
        )}
        <h1 className="truncate text-center text-[22px] font-semibold tracking-wide">{title}</h1>
        <div className="flex justify-end">{right}</div>
      </div>
    </header>
  )
}
