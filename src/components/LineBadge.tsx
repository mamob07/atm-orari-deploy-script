import { lineKind, lineLabel, type LiteRoute } from '@/lib/atm'
import { Icon } from './Icon'

const METRO: Record<string, string> = {
  '1': 'bg-[#e3231b] text-white',
  '2': 'bg-[#009e4f] text-white',
  '3': 'bg-[#f9bd00] text-[#1d1500]',
  '4': 'bg-[#0067b1] text-white',
  '5': 'bg-[#9b5aa5] text-white',
}

const SIZES = {
  sm: 'h-7 gap-1 rounded-lg px-2 text-sm [&_svg]:size-4',
  md: 'h-11 gap-2 rounded-2xl px-3 text-xl [&_svg]:size-6',
  lg: 'h-14 gap-2.5 rounded-2xl px-4 text-2xl [&_svg]:size-7',
}

export function LineBadge({
  route,
  size = 'md',
  className = '',
}: {
  route: Pick<LiteRoute, 'n' | 't'>
  size?: keyof typeof SIZES
  className?: string
}) {
  const kind = lineKind(route.t)
  const base = `inline-flex shrink-0 items-center font-extrabold tabular-nums leading-none ${SIZES[size]}`
  if (kind === 'metro') {
    return (
      <span className={`${base} ${METRO[route.n] ?? 'bg-white text-ink'} ${className}`}>
        {lineLabel(route)}
      </span>
    )
  }
  return (
    <span
      className={`${base} border-2 border-accent text-white ${className}`}
      aria-label={`${kind === 'tram' ? 'Tram' : 'Bus'} ${route.n}`}
    >
      <Icon name={kind} strokeWidth={1.8} />
      {route.n}
    </span>
  )
}
