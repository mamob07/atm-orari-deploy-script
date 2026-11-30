// Shared (server + client) types and helpers for ATM lines, stops and timetables.

export type Direction = { h: string; s: string[] }
export type RouteInfo = { id: string; n: string; t: number; d: string; o?: string; dirs: Direction[] }
export type LiteRoute = Pick<RouteInfo, 'id' | 'n' | 't' | 'd'>
export type StopInfo = { id: string; h: string; n: string; la: number; lo: number; r: string[] }
/** Feed dates (YYYYMMDD) and the service group active on each date. */
export type ServiceDays = { dates: string[]; groups: number[] }
/** Departures grouped by pattern: [patternIndex, minutes[], destinationIndexes?]. */
export type RouteSchedule = { dest: string[]; d: ([number, number[]] | [number, number[], number[]])[] }
/** `p` lists the service groups of each pattern. */
export type StopSchedule = { p: number[][]; r: Record<string, RouteSchedule> }
/** Response of /dati/orari/[id]. */
export type StopTimetable = StopSchedule & { days: ServiceDays }
export type LiveLine = {
  code: string
  description: string
  direction: string
  wait: string | null
  bulletins: number
}

/** Real-time data for a stop, including PDF timetable link. */
export type StopRealtime =
  | { ok: true; updatedAt: string; lines: LiveLine[]; bookletUrl: string | null }
  | { ok: false; reason: 'unsupported' | 'blocked' | 'error' | 'unreachable'; bookletUrl: string | null }

/** @deprecated Use StopRealtime instead */
export type LiveResponse = StopRealtime


const SMALL = new Set([
  'di', 'del', 'della', 'delle', 'dei', 'degli', 'dello', 'de', 'da', 'dal', 'dalla', 'e', 'ed',
  'al', 'alla', 'alle', 'ai', 'agli', 'in', 'per', 'sul', 'sulla', 'con',
])
const UPPER = /^(m[1-5]|fs|fn|fnm|mm|tibb|atm|rfi|n\d+|nm\d|s\d+|ii|iii|iv|xx|xxv|xxii|xxiv)$/

/** GTFS names are lowercase: "p.za abbiategrasso m2" -> "P.za Abbiategrasso M2". */
export function titleCase(raw: string): string {
  let first = true
  return raw
    .toLowerCase()
    .split(/(\s+|-|\/)/)
    .map((tok) => {
      if (!tok.trim() || tok === '-' || tok === '/') return tok
      const [, open = '', core = '', close = ''] = tok.match(/^(\(?)(.*?)([),.:]*)$/) ?? []
      let out: string
      if (UPPER.test(core)) out = core.toUpperCase()
      else if (/^([a-z]\.)+$/.test(core)) out = core.toUpperCase()
      else if (!first && !open && SMALL.has(core)) out = core
      else if (!first && /^(dell|dall|all|nell|sull|d|l)'/.test(core))
        out = core.replace(/'(\p{L})/u, (_, c: string) => `'${c.toUpperCase()}`)
      else
        out = (core.charAt(0).toUpperCase() + core.slice(1)).replace(
          /'(\p{L})/u,
          (_, c: string) => `'${c.toUpperCase()}`,
        )
      first = false
      return open + out + close
    })
    .join('')
}

export const lineLabel = (r: Pick<RouteInfo, 'n' | 't'>) => (r.t === 1 ? `M${r.n}` : r.n)
export type LineKind = 'metro' | 'tram' | 'bus'
export const lineKind = (t: number): LineKind => (t === 1 ? 'metro' : t === 0 ? 'tram' : 'bus')
export const isNightLine = (r: Pick<RouteInfo, 'n'>) => /^N/i.test(r.n)
export const lite = (r: RouteInfo): LiteRoute => ({ id: r.id, n: r.n, t: r.t, d: r.d })

export const timetableFile = (stopId: string) =>
  `/dati/orari/${encodeURIComponent(stopId)}`

/** Timetables are stored in fixed buckets; both the importer and readers use this. */
export const BUCKETS = 192
export function bucketOf(stopId: string) {
  let h = 2166136261
  for (let i = 0; i < stopId.length; i++) {
    h ^= stopId.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) % BUCKETS
}
export const stopHref = (stopId: string, routeId?: string) =>
  `/fermate/${encodeURIComponent(stopId)}${routeId ? `?linea=${encodeURIComponent(routeId)}` : ''}`

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

// ---- Time (always Europe/Rome)

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const romeFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Rome',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  weekday: 'short',
  hourCycle: 'h23',
})

export function romeParts(date: Date) {
  const p = Object.fromEntries(romeFmt.formatToParts(date).map((x) => [x.type, x.value]))
  return {
    y: Number(p.year),
    m: Number(p.month),
    d: Number(p.day),
    wd: WEEKDAYS.indexOf(p.weekday),
    minutes: Number(p.hour) * 60 + Number(p.minute),
  }
}

function easter(y: number) {
  const a = y % 19
  const b = Math.floor(y / 100)
  const c = y % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return { month, day }
}

// National holidays plus Sant'Ambrogio (Milan's patron, 7 December)
const HOLIDAYS = ['1-1', '1-6', '4-25', '5-1', '6-2', '8-15', '11-1', '12-7', '12-8', '12-25', '12-26']

const ymd = (date: Date) =>
  `${date.getUTCFullYear()}${String(date.getUTCMonth() + 1).padStart(2, '0')}${String(date.getUTCDate()).padStart(2, '0')}`

function isHoliday(date: Date) {
  const y = date.getUTCFullYear()
  const m = date.getUTCMonth() + 1
  const d = date.getUTCDate()
  const e = easter(y)
  const easterMonday = new Date(Date.UTC(y, e.month - 1, e.day + 1))
  return (
    HOLIDAYS.includes(`${m}-${d}`) ||
    (easterMonday.getUTCMonth() + 1 === m && easterMonday.getUTCDate() === d)
  )
}

/** Calendar day in Europe/Rome as a UTC-noon Date (safe for date arithmetic). */
export function romeDay(now: Date, offsetDays = 0) {
  const { y, m, d } = romeParts(now)
  return new Date(Date.UTC(y, m - 1, d + offsetDays, 12))
}

export type DayService = { group: number | null; estimated: boolean; key: string }

/**
 * Service group for a calendar day. Dates in the feed use their exact services;
 * dates outside it reuse the latest feed date with the same weekday (holidays
 * behave like Sundays) and are flagged as estimated.
 */
export function serviceFor(days: ServiceDays, date: Date): DayService {
  const key = ymd(date)
  const i = days.dates.indexOf(key)
  if (i >= 0) return { group: days.groups[i], estimated: false, key }
  const wd = isHoliday(date) ? 0 : date.getUTCDay()
  for (let j = days.dates.length - 1; j >= 0; j--) {
    const s = days.dates[j]
    const cand = new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8), 12))
    const cwd = isHoliday(cand) ? 0 : cand.getUTCDay()
    if (cwd === wd && !(wd !== 0 && isHoliday(cand))) return { group: days.groups[j], estimated: true, key }
  }
  return { group: null, estimated: true, key }
}

/** Sorted [minute, destinationIndex] departures of a route on a service group. */
export function departuresOn(rs: RouteSchedule, patterns: number[][], group: number | null): [number, number][] {
  if (group === null) return []
  const out: [number, number][] = []
  for (const [pi, times, dests] of rs.d) {
    if (!patterns[pi]?.includes(group)) continue
    times.forEach((t, i) => out.push([t, dests ? dests[i] : 0]))
  }
  return out.sort((a, b) => a[0] - b[0] || a[1] - b[1])
}

export type Upcoming = { at: number; wait: number; dest: number; estimated: boolean }

/** Next scheduled departures, including after-midnight runs of the previous service day. */
export function nextDepartures(rs: RouteSchedule, tt: StopTimetable, now: Date, limit = 3): Upcoming[] {
  const minutes = romeParts(now).minutes
  const res: Upcoming[] = []
  const yesterday = serviceFor(tt.days, romeDay(now, -1))
  for (const [t, dest] of departuresOn(rs, tt.p, yesterday.group)) {
    if (t >= 1440 && t - 1440 >= minutes)
      res.push({ at: t - 1440, wait: t - 1440 - minutes, dest, estimated: yesterday.estimated })
  }
  const today = serviceFor(tt.days, romeDay(now))
  for (const [t, dest] of departuresOn(rs, tt.p, today.group)) {
    if (t >= minutes) res.push({ at: t, wait: t - minutes, dest, estimated: today.estimated })
  }
  if (res.length < limit) {
    const tomorrow = serviceFor(tt.days, romeDay(now, 1))
    for (const [t, dest] of departuresOn(rs, tt.p, tomorrow.group)) {
      res.push({ at: t + 1440, wait: t + 1440 - minutes, dest, estimated: tomorrow.estimated })
      if (res.length >= limit * 3) break
    }
  }
  return res.sort((a, b) => a.at - b.at).slice(0, limit)
}

export const pad = (n: number) => String(n).padStart(2, '0')
export const clock = (at: number) => `${pad(Math.floor(at / 60) % 24)}:${pad(at % 60)}`

export function mainDest(rs: RouteSchedule): number {
  const counts = new Map<number, number>()
  for (const [, times, dests] of rs.d) times.forEach((_, i) => counts.set(dests?.[i] ?? 0, (counts.get(dests?.[i] ?? 0) ?? 0) + 1))
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0
}

export const sameLine = (live: LiveLine, r: Pick<RouteInfo, 'n'>) =>
  live.code.trim().toUpperCase() === r.n.toUpperCase()
