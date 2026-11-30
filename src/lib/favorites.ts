'use client'

// Favourites store. Signed-in users sync with their account (`/account/*`);
// guests keep a local list in this browser, merged into the account at login.
import { useSyncExternalStore } from 'react'

export type Favorite = {
  stopId: string
  name: string
  /** Main direction served at the stop, to tell same-named stops apart. */
  dest: string
  /** Selected line ids; empty means every line serving the stop. */
  routes: string[]
}
export type SessionUser = { email: string; name: string | null; role: string }
export type SessionState = {
  status: 'loading' | 'guest' | 'user'
  user: SessionUser | null
  favorites: Favorite[]
  syncError: string | null
}

const KEY = 'atm-orari:preferiti:v1'
const LOADING: SessionState = { status: 'loading', user: null, favorites: [], syncError: null }
let state: SessionState = LOADING
const listeners = new Set<() => void>()
let started = false

function set(next: Partial<SessionState>) {
  state = { ...state, ...next }
  listeners.forEach((l) => l())
}

function readLocal(): Favorite[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(parsed)
      ? parsed
          .filter((f) => f && typeof f.stopId === 'string')
          .map((f) => ({
            stopId: f.stopId,
            name: String(f.name ?? f.stopId),
            dest: String(f.dest ?? ''),
            routes: Array.isArray(f.routes) ? f.routes.map(String) : [],
          }))
      : []
  } catch {
    return []
  }
}
const writeLocal = (list: Favorite[]) => localStorage.setItem(KEY, JSON.stringify(list))

async function save(list: Favorite[]) {
  const res = await fetch('/account/preferiti', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ favorites: list }),
  })
  if (res.status === 401) {
    set({ status: 'guest', user: null })
    throw new Error('Sessione scaduta: accedi di nuovo.')
  }
  if (!res.ok) throw new Error('Salvataggio non riuscito.')
}

async function adopt(user: SessionUser, serverFavs: Favorite[]) {
  const local = readLocal()
  const extra = local.filter((l) => !serverFavs.some((s) => s.stopId === l.stopId))
  const merged = [...serverFavs, ...extra]
  set({ status: 'user', user, favorites: merged, syncError: null })
  if (extra.length) {
    try {
      await save(merged)
      localStorage.removeItem(KEY)
    } catch (e) {
      set({ syncError: e instanceof Error ? e.message : 'Sincronizzazione non riuscita.' })
    }
  } else if (local.length) {
    localStorage.removeItem(KEY)
  }
}

async function loadSession() {
  try {
    const res = await fetch('/account/sessione', { cache: 'no-store' })
    const json = (await res.json()) as { user: SessionUser | null; favorites: Favorite[] }
    if (json.user) await adopt(json.user, json.favorites)
    else set({ status: 'guest', user: null, favorites: readLocal() })
  } catch {
    set({ status: 'guest', user: null, favorites: readLocal() })
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  if (!started) {
    started = true
    void loadSession()
    window.addEventListener('storage', (e) => {
      if (e.key === KEY && state.status === 'guest') set({ favorites: readLocal() })
    })
  }
  return () => listeners.delete(cb)
}

function update(next: Favorite[]) {
  const prev = state.favorites
  set({ favorites: next, syncError: null })
  if (state.status === 'user') {
    save(next).catch((e) =>
      set({ favorites: prev, syncError: e instanceof Error ? e.message : 'Salvataggio non riuscito.' }),
    )
  } else {
    writeLocal(next)
  }
}

/** `null` until the session has loaded. */
export function useFavorites(): Favorite[] | null {
  return useSyncExternalStore(
    subscribe,
    () => (state.status === 'loading' ? null : state.favorites),
    () => null,
  )
}

export function useSession(): SessionState {
  return useSyncExternalStore(subscribe, () => state, () => LOADING)
}

export const favorites = {
  has: (stopId: string) => state.favorites.some((f) => f.stopId === stopId),
  toggle(stop: { id: string; n: string; h: string }) {
    const list = state.favorites
    update(
      list.some((f) => f.stopId === stop.id)
        ? list.filter((f) => f.stopId !== stop.id)
        : [...list, { stopId: stop.id, name: stop.n, dest: stop.h, routes: [] }],
    )
  },
  remove: (stopId: string) => update(state.favorites.filter((f) => f.stopId !== stopId)),
  move(stopId: string, delta: number) {
    const list = [...state.favorites]
    const i = list.findIndex((f) => f.stopId === stopId)
    const j = i + delta
    if (i < 0 || j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j], list[i]]
    update(list)
  },
  /** Toggle one line in a favourite; `all` is the full list of lines at the stop. */
  toggleRoute(stopId: string, routeId: string, all: string[]) {
    update(
      state.favorites.map((f) => {
        if (f.stopId !== stopId) return f
        const current = f.routes.length ? f.routes : all
        let next = current.includes(routeId) ? current.filter((r) => r !== routeId) : [...current, routeId]
        if (!next.length) return f // keep at least one line
        next = all.filter((r) => next.includes(r))
        return { ...f, routes: next.length === all.length ? [] : next }
      }),
    )
  },
}

type AuthResult = { ok: true } | { ok: false; error?: string; errors?: Record<string, string> }

async function authRequest(url: string, body: unknown): Promise<AuthResult> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const json = await res.json()
    if (!json.ok) return { ok: false, error: json.error, errors: json.errors }
    await adopt(json.user, json.favorites)
    return { ok: true }
  } catch {
    return { ok: false, error: 'Connessione non riuscita. Riprova.' }
  }
}

export const session = {
  login: (email: string, password: string) => authRequest('/auth/accedi', { email, password }),
  signup: (email: string, password: string, name: string) =>
    authRequest('/auth/registrati', { email, password, name }),
  async logout() {
    await fetch('/auth/esci', { method: 'POST' }).catch(() => {})
    set({ status: 'guest', user: null, favorites: readLocal(), syncError: null })
  },
}
