import type { SVGProps } from 'react'

const paths = {
  'file-text': (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </>
  ),
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </>
  ),
  bus: (
    <>
      <rect x="5" y="3.5" width="14" height="14.5" rx="3" />
      <path d="M5 8h14M5 12.5h14M8 18v2.5M16 18v2.5" />
      <circle cx="8.5" cy="15.2" r=".9" fill="currentColor" />
      <circle cx="15.5" cy="15.2" r=".9" fill="currentColor" />
    </>
  ),
  tram: (
    <>
      <rect x="6" y="6.5" width="12" height="11.5" rx="3" />
      <path d="M9 3h6M12 3v3.5M6 12h12M9 18l-2 3M15 18l2 3" />
    </>
  ),
  metro: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M8 16.5v-9l4 5 4-5v9" />
    </>
  ),
  chevronRight: <path d="M9 5.5 15.5 12 9 18.5" />,
  chevronLeft: <path d="M15 5.5 8.5 12l6.5 6.5" />,
  refresh: <path d="M19.5 10a8 8 0 0 0-14.6-2.5M4.5 4v4h4M4.5 14a8 8 0 0 0 14.6 2.5M19.5 20v-4h-4" />,
  star: (
    <path d="m12 3.6 2.6 5.3 5.8.85-4.2 4.1 1 5.8L12 16.9l-5.2 2.75 1-5.8-4.2-4.1 5.8-.85z" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  alert: (
    <>
      <path d="M12 4 21 20H3z" />
      <path d="M12 10v4M12 17v.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  lines: <path d="M4 6h16M4 12h16M4 18h10" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  user: (
    <>
      <circle cx="12" cy="8.5" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  logout: <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10" />,
  cloud: <path d="M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6 1.6A3.8 3.8 0 0 1 17.5 18.5z" />,
  signal: (
    <>
      <path d="M5 12a7 7 0 0 1 14 0M8.2 12a3.8 3.8 0 0 1 7.6 0" />
      <circle cx="12" cy="12.5" r="1.3" fill="currentColor" />
    </>
  ),
} as const

export type IconName = keyof typeof paths

export function Icon({
  name,
  filled,
  ...props
}: { name: IconName; filled?: boolean } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  )
}
