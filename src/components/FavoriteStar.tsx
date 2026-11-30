'use client'

import { favorites, useFavorites } from '@/lib/favorites'
import { Icon } from './Icon'

export function FavoriteStar({
  stop,
  className = '',
}: {
  stop: { id: string; n: string; h: string }
  className?: string
}) {
  const favs = useFavorites()
  const active = favs?.some((f) => f.stopId === stop.id) ?? false
  return (
    <button
      type="button"
      onClick={() => favorites.toggle(stop)}
      aria-pressed={active}
      aria-label={active ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
      className={`grid size-12 shrink-0 place-items-center rounded-full transition hover:bg-white/5 ${
        active ? 'text-accent' : 'text-white/60 hover:text-white'
      } ${className}`}
    >
      <Icon name="star" filled={active} className="size-7" strokeWidth={1.9} />
    </button>
  )
}
