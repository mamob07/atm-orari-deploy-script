'use client'

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import {
  timetableFile,
  type LiveLine,
  type LiveResponse,
  type RouteInfo,
  type StopInfo,
  type StopRealtime,
  type StopTimetable,
} from './atm'

const cache = new Map<string, Promise<unknown>>()

async function fetchJson(url: string, init?: RequestInit) {
  const r = await fetch(url, init)
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json()
}

/**
 * Loads and memoizes JSON. If the response does not have the expected shape
 * (e.g. an old or empty copy from the HTTP cache), it is refetched bypassing
 * the browser cache once before failing.
 */
function load<T>(url: string, valid: (data: unknown) => boolean): Promise<T> {
  let p = cache.get(url)
  if (!p) {
    p = fetchJson(url)
      .then(async (data) => {
        if (valid(data)) return data
        const fresh = await fetchJson(url, { cache: 'reload' })
        if (!valid(fresh)) throw new Error('Dati non validi')
        return fresh
      })
      .catch((e) => {
        cache.delete(url)
        throw e
      })
    cache.set(url, p)
  }
  return p as Promise<T>
}

const nonEmptyArray = (d: unknown) => Array.isArray(d) && d.length > 0
const isTimetable = (d: unknown) => {
  const t = d as Partial<StopTimetable> | null
  return !!t && typeof t.r === 'object' && Array.isArray(t.p) && Array.isArray(t.days?.dates)
}

export const loadRoutes = () => load<RouteInfo[]>('/dati/linee', nonEmptyArray)
export const loadStops = () => load<StopInfo[]>('/dati/fermate', nonEmptyArray)
export const loadTimetable = (stopId: string) => load<StopTimetable>(timetableFile(stopId), isTimetable)

export function useData<T>(fn: () => Promise<T>, key: string) {
  const [state, setState] = useState<{ key: string; data?: T; error?: boolean }>({ key })
  useEffect(() => {
    let alive = true
    fn().then(
      (data) => alive && setState({ key, data }),
      () => alive && setState({ key, error: true }),
    )
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return state.key === key ? state : { key }
}

export function useNow(intervalMs = 15000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(t)
  }, [intervalMs])
  return [now, () => setNow(new Date())] as const
}

type LiveState =
  | { status: 'loading'; lines: LiveLine[]; bookletUrl: string | null }
  | { status: 'live'; lines: LiveLine[]; updatedAt: string; bookletUrl: string | null }
  | { status: 'offline'; lines: LiveLine[]; reason: string; bookletUrl: string | null }

const UNSUPPORTED: LiveState = { status: 'offline', lines: [], reason: 'unsupported', bookletUrl: null }

// App-wide real-time availability, so the "unavailable" notice is shown once per page
type RealtimeHealth = 'unknown' | 'live' | 'offline'
let health: RealtimeHealth = 'unknown'
const healthListeners = new Set<() => void>()
function setHealth(next: RealtimeHealth) {
  if (health === next || (health === 'live' && next === 'offline')) return
  health = next
  healthListeners.forEach((l) => l())
}
export function useRealtimeHealth() {
  return useSyncExternalStore(
    (cb) => {
      healthListeners.add(cb)
      return () => healthListeners.delete(cb)
    },
    () => health,
    () => 'unknown' as RealtimeHealth,
  )
}

/** Real-time waits from the ATM proxy route; polls every 30 s for surface stops. */
export function useArrivals(stopId: string) {
  const supported = /^\d+$/.test(stopId)
  const [state, setState] = useState<LiveState>({ status: 'loading', lines: [], bookletUrl: null })
  const [refreshing, setRefreshing] = useState(false)

  const refresh = useCallback(async () => {
    if (!supported) return
    setRefreshing(true)
    try {
      const res = await fetch(`/arrivi/${stopId}`, { cache: 'no-store' })
      const json = (await res.json()) as StopRealtime
      setState(
        json.ok
          ? { status: 'live', lines: json.lines, updatedAt: json.updatedAt, bookletUrl: json.bookletUrl }
          : { status: 'offline', lines: [], reason: json.reason, bookletUrl: null },
      )
      setHealth(json.ok ? 'live' : 'offline')
    } catch {
      setState({ status: 'offline', lines: [], reason: 'unreachable', bookletUrl: null })
      setHealth('offline')
    } finally {
      setRefreshing(false)
    }
  }, [stopId, supported])

  useEffect(() => {
    if (!supported) return
    void refresh()
    const t = setInterval(refresh, 30000)
    return () => clearInterval(t)
  }, [refresh, supported])

  return { ...(supported ? state : UNSUPPORTED), refreshing, refresh }
}
