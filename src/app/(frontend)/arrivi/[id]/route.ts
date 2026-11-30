import config from '@payload-config'
import { getPayload } from 'payload'
import type { LiveLine, LiveResponse, StopRealtime } from '@/lib/atm'
import { logEvent } from '@/lib/app-log'

// Proxy esterno (Python + curl_cffi) che chiama ATM con Chrome TLS impersonation
// Deploy: vedi proxy/README.md
// Imposta ATMPROXY_URL nelle env vars (es. https://atm-proxy.tuodominio.com)
const PROXY_URL = process.env.ATMPROXY_URL?.replace(/\/$/, '')

// Fallback diretto ATM (usato se PROXY_URL non è configurato)
const ATM = 'https://giromilano.atm.it/proxy.tpportal/api/tpPortal/geodata/pois/stops/'

type AtmStop = {
  Lines?: Array<{
    Line?: { LineCode?: string; LineDescription?: string }
    Direction?: string | number
    WaitMessage?: string | null
    TrafficBulletins?: unknown[]
  }>
  BookletUrl?: string
}

const json = (body: StopRealtime) =>
  Response.json(body, { headers: { 'Cache-Control': 'no-store' } })

// Throttled health log of the ATM upstream (at most one entry per outcome per period)
async function logUpstream(outcome: string, details: Record<string, unknown>) {
  const payload = await getPayload({ config }).catch(() => null)
  if (!payload) return
  if (outcome === 'ok') {
    await logEvent(payload, 'info', 'realtime', 'Tempo reale ATM raggiungibile', details, { throttleKey: 'realtime:ok', throttleMs: 60 * 60 * 1000 })
  } else {
    await logEvent(payload, 'warn', 'realtime', `Tempo reale ATM non disponibile (${outcome})`, details, { throttleKey: `realtime:${outcome}` })
  }
}

async function fetchViaProxy(stopId: string): Promise<StopRealtime | null> {
  if (!PROXY_URL) return null
  try {
    const res = await fetch(`${PROXY_URL}/arrivi/${stopId}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return null
    const data = await res.json() as StopRealtime
    // Valida che reason sia tra i valori ammessi
    const validReasons = ['unsupported', 'blocked', 'error', 'unreachable'] as const
    if (!data.ok && !validReasons.includes(data.reason as any)) {
      return { ok: false, reason: 'error', bookletUrl: data.bookletUrl }
    }
    return data
  } catch {
    return null
  }
}

async function fetchDirectAtm(stopId: string): Promise<StopRealtime> {
  const res = await fetch(ATM + stopId, {
    cache: 'no-store',
    signal: AbortSignal.timeout(6000),
    headers: {
      Accept: 'application/json, text/plain, */*',
      'Accept-Language': 'it-IT,it;q=0.9',
      Referer: 'https://giromilano.atm.it/',
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
    },
  })
  if (!res.ok) {
    const reason = res.status === 403 ? 'blocked' : 'error'
    return { ok: false, reason, bookletUrl: null }
  }
  const data = (await res.json()) as AtmStop
  const lines: LiveLine[] = (data.Lines ?? []).map((l) => ({
    code: String(l.Line?.LineCode ?? ''),
    description: String(l.Line?.LineDescription ?? ''),
    direction: String(l.Direction ?? ''),
    wait: typeof l.WaitMessage === 'string' && l.WaitMessage.trim() ? l.WaitMessage.trim() : null,
    bulletins: Array.isArray(l.TrafficBulletins) ? l.TrafficBulletins.length : 0,
  }))
  const bookletUrl = typeof data.BookletUrl === 'string' && data.BookletUrl.trim() ? data.BookletUrl.trim() : null
  return { ok: true, updatedAt: new Date().toISOString(), lines, bookletUrl }
}

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  if (!/^\d{3,7}$/.test(id)) return json({ ok: false, reason: 'unsupported', bookletUrl: null })

  const started = Date.now()

  // 1. Prova prima il proxy esterno (se configurato)
  if (PROXY_URL) {
    const proxyResult = await fetchViaProxy(id)
    if (proxyResult) {
      await logUpstream(proxyResult.ok ? 'ok' : proxyResult.reason, { stop: id, ms: Date.now() - started, via: 'proxy' })
      return json(proxyResult)
    }
    // Se proxy fallisce, logga e prova fallback diretto
    await logUpstream('proxy_failed', { stop: id, ms: Date.now() - started })
  }

  // 2. Fallback: chiamata diretta ad ATM (potrebbe essere bloccata)
  try {
    const directResult = await fetchDirectAtm(id)
    await logUpstream(directResult.ok ? 'ok' : directResult.reason, { stop: id, ms: Date.now() - started, via: 'direct' })
    return json(directResult)
  } catch (err) {
    await logUpstream('unreachable', { stop: id, error: err instanceof Error ? err.message : String(err) })
    return json({ ok: false, reason: 'unreachable', bookletUrl: null })
  }
}