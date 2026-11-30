import type { Payload } from 'payload'

type Level = 'info' | 'warn' | 'error'
type Source = 'import' | 'realtime' | 'auth' | 'system'

// Per-instance throttle so high-frequency events (e.g. real-time polling) don't flood the log
const lastLogged = new Map<string, number>()

export async function logEvent(
  payload: Payload,
  level: Level,
  source: Source,
  message: string,
  details?: Record<string, unknown>,
  { throttleKey, throttleMs = 15 * 60 * 1000 }: { throttleKey?: string; throttleMs?: number } = {},
) {
  if (throttleKey) {
    const last = lastLogged.get(throttleKey) ?? 0
    if (Date.now() - last < throttleMs) return
    lastLogged.set(throttleKey, Date.now())
  }
  try {
    await payload.create({
      collection: 'app-logs',
      overrideAccess: true,
      depth: 0,
      select: { level: true },
      data: { level, source, message: message.slice(0, 500), details },
    })
  } catch {
    // Logging must never break the caller
  }
}
