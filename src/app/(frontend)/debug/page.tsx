import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getPayload, type Where } from 'payload'
import { BUCKETS, romeParts } from '@/lib/atm'
import { appAuth } from '@/lib/app-auth'
import { Icon } from '@/components/Icon'
import { TopBar } from '@/components/TopBar'
import { checkNow, forceImport } from './actions'
import { SubmitButton } from './SubmitButton'

export const metadata: Metadata = { title: 'Monitoraggio · ATM Orari', robots: { index: false } }

type Props = { searchParams: Promise<{ livello?: string; origine?: string; esito?: string }> }

const romeFmt = new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome',
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})
const fmt = (iso?: string | null) => (iso ? romeFmt.format(new Date(iso)) : '—')
const ago = (iso?: string | null) => {
  if (!iso) return ''
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (min < 1) return 'adesso'
  if (min < 60) return `${min} min fa`
  if (min < 60 * 48) return `${Math.round(min / 60)} h fa`
  return `${Math.round(min / 1440)} giorni fa`
}
const ms = (n?: number | null) => (n == null ? '—' : n < 1000 ? `${n} ms` : `${(n / 1000).toFixed(1)} s`)

function nextRun(now = new Date()) {
  const t = new Date(now)
  t.setUTCMinutes(0, 0, 0)
  for (let i = 1; i <= 48; i++) {
    const c = new Date(t.getTime() + i * 3600000)
    if (Math.floor(romeParts(c).minutes / 60) === 2) return c.toISOString()
  }
  return null
}

async function probe(url: string, init?: RequestInit) {
  const start = Date.now()
  try {
    const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(6000), ...init })
    return { ok: res.ok, status: res.status, ms: Date.now() - start, res }
  } catch (err) {
    return { ok: false, status: 0, ms: Date.now() - start, error: err instanceof Error ? err.message : String(err) }
  }
}

const TONE = {
  ok: 'bg-live/15 text-live',
  warn: 'bg-warn/15 text-warn',
  error: 'bg-red-500/15 text-red-300',
  muted: 'bg-white/5 text-muted',
  info: 'bg-sky-400/15 text-sky-300',
} as const
type Tone = keyof typeof TONE

function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${TONE[tone]}`}>
      {children}
    </span>
  )
}

function Card({ title, children, right }: { title: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <section className="rounded-[24px] border-2 border-line bg-panel/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-muted">{title}</h2>
        {right}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function Stat({ label, value, sub }: { label: string; value: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-ink px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-1 truncate text-lg font-extrabold tabular-nums">{value}</p>
      {sub && <p className="mt-0.5 truncate text-xs text-muted">{sub}</p>}
    </div>
  )
}

const RUN_TONE: Record<string, Tone> = { updated: 'ok', unchanged: 'info', skipped: 'muted', failed: 'error', running: 'warn' }
const RUN_LABEL: Record<string, string> = {
  updated: 'Aggiornato',
  unchanged: 'Nessuna novità',
  skipped: 'Saltato',
  failed: 'Errore',
  running: 'In corso',
}
const LEVEL_TONE: Record<string, Tone> = { info: 'info', warn: 'warn', error: 'error' }
const SOURCE_LABEL: Record<string, string> = { import: 'Importazione', realtime: 'Tempo reale', auth: 'Accessi', system: 'Sistema' }

export default async function DebugPage({ searchParams }: Props) {
  const user = await appAuth.getUser()
  if (!user) redirect('/accedi')
  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen">
        <TopBar title="Monitoraggio" back="/account" />
        <main className="mx-auto max-w-md px-4 pt-16 text-center">
          <h2 className="text-2xl font-extrabold">Accesso riservato</h2>
          <p className="mt-3 text-muted">
            Questa pagina è disponibile solo per gli amministratori. Il ruolo si assegna dal pannello /admin.
          </p>
        </main>
      </div>
    )
  }

  const { livello, origine, esito } = await searchParams
  const payload = await getPayload({ config })
  const asUser = { user, overrideAccess: false as const }

  const logWhere: Where = {
    and: [
      ...(livello ? [{ level: { equals: livello } }] : []),
      ...(origine ? [{ source: { equals: origine } }] : []),
    ],
  }

  const [dataset, runs, logs, jobs, ckan, atm] = await Promise.all([
    payload.findGlobal({
      slug: 'timetable-dataset',
      ...asUser,
      select: {
        lastStatus: true, lastCheckAt: true, importedAt: true, lastMessage: true, feedVersion: true,
        validFrom: true, validTo: true, stopCount: true, routeCount: true, scheduleVersion: true,
      },
    }),
    payload.find({ collection: 'import-runs', ...asUser, sort: '-startedAt', limit: 40, depth: 0 }),
    payload.find({ collection: 'app-logs', ...asUser, where: logWhere, sort: '-createdAt', limit: 100, depth: 0 }),
    payload.find({ collection: 'payload-jobs', ...asUser, sort: '-createdAt', limit: 10, depth: 0 }),
    probe('https://dati.comune.milano.it/api/3/action/package_show?id=ae3f3db9-de61-45b7-94e7-9395c0e3ef53'),
    probe('https://giromilano.atm.it/proxy.tpportal/api/tpPortal/geodata/pois/stops/12893', {
      headers: { Accept: 'application/json', Referer: 'https://giromilano.atm.it/', 'User-Agent': 'Mozilla/5.0' },
    }),
  ])

  // Aggregates across all accounts: computed server-side after the admin check above
  const dbStart = Date.now()
  const [chunkCount, userCount, adminCount, userFavs] = await Promise.all([
    dataset.scheduleVersion
      ? payload.count({ collection: 'timetable-chunks', overrideAccess: true, where: { version: { equals: dataset.scheduleVersion } } })
      : Promise.resolve({ totalDocs: 0 }),
    payload.count({ collection: 'users', overrideAccess: true }),
    payload.count({ collection: 'users', overrideAccess: true, where: { role: { equals: 'admin' } } }),
    payload.find({ collection: 'users', overrideAccess: true, select: { favorites: true }, limit: 1000, depth: 0 }),
  ])
  const dbMs = Date.now() - dbStart
  const favTotal = userFavs.docs.reduce((n, u) => n + (u.favorites?.length ?? 0), 0)

  let latestFeed = ''
  if (ckan.ok && 'res' in ckan && ckan.res) {
    const j = await ckan.res.json().catch(() => null)
    latestFeed = String(j?.result?.version ?? '')
  }
  const updateAvailable = latestFeed && dataset.feedVersion && latestFeed !== dataset.feedVersion

  const validTo = dataset.validTo?.split('/').reverse().join('-')
  const daysLeft = validTo ? Math.ceil((new Date(`${validTo}T23:59:59+01:00`).getTime() - Date.now()) / 86400000) : null

  // Scheduler wake-ups in the last 3 days (scheduled runs, including skipped)
  const wakeups = runs.docs
    .filter((r) => r.trigger === 'scheduled' && r.startedAt && Date.now() - new Date(r.startedAt).getTime() < 3 * 86400000)
    .map((r) => new Date(r.startedAt!).toISOString().slice(11, 16))
  const wakeupHours = [...new Set(wakeups)].sort()
  const lastSuccess = runs.docs.find((r) => r.status === 'updated' || r.status === 'unchanged')
  const staleRunning = runs.docs.filter(
    (r) => r.status === 'running' && r.startedAt && Date.now() - new Date(r.startedAt).getTime() > 15 * 60000,
  )

  const mem = process.memoryUsage()
  const now = new Date()
  const filterLink = (key: 'livello' | 'origine', value?: string) => {
    const p = new URLSearchParams()
    const next = { livello, origine, [key]: value }
    if (next.livello) p.set('livello', next.livello)
    if (next.origine) p.set('origine', next.origine)
    const q = p.toString()
    return `/debug${q ? `?${q}` : ''}#log`
  }

  return (
    <div className="min-h-screen pb-20">
      <TopBar title="Monitoraggio" back="/account" />
      <main className="mx-auto max-w-4xl space-y-6 px-4 pt-6 sm:px-5">
        <div className="flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Debug</p>
            <h2 className="mt-1 text-3xl font-extrabold">Stato dell&apos;app</h2>
          </div>
          <p className="text-sm tabular-nums text-muted">
            {fmt(now.toISOString())} Milano · {now.toISOString().slice(11, 19)} UTC
          </p>
        </div>

        {esito && (
          <p className="flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm">
            <Icon name="activity" className="mt-0.5 size-4 shrink-0 text-accent" />
            {esito}
          </p>
        )}

        <Card title="Controlli">
          <ul className="divide-y divide-line">
            {[
              {
                name: 'Database (Payload)',
                tone: (chunkCount.totalDocs === BUCKETS ? 'ok' : 'error') as Tone,
                status: chunkCount.totalDocs === BUCKETS ? 'OK' : 'Incompleto',
                detail: `${chunkCount.totalDocs}/${BUCKETS} blocchi orari attivi · ${dbMs} ms`,
              },
              {
                name: 'Portale Open Data (feed GTFS)',
                tone: (ckan.ok ? (updateAvailable ? 'warn' : 'ok') : 'error') as Tone,
                status: ckan.ok ? (updateAvailable ? 'Nuova versione' : 'OK') : 'Errore',
                detail: ckan.ok
                  ? `Versione pubblicata ${latestFeed || '?'} · attiva ${dataset.feedVersion || '—'} · ${ckan.ms} ms`
                  : `HTTP ${ckan.status || '—'} ${'error' in ckan ? ckan.error : ''}`,
              },
              {
                name: 'Tempo reale ATM (GiroMilano)',
                tone: (atm.ok ? 'ok' : 'warn') as Tone,
                status: atm.ok ? 'OK' : atm.status === 403 ? 'Bloccato' : 'Non raggiungibile',
                detail: atm.ok
                  ? `Risponde in ${atm.ms} ms`
                  : `HTTP ${atm.status || '—'} in ${atm.ms} ms: l'app mostra gli orari programmati`,
              },
            ].map((c) => (
              <li key={c.name} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0">
                <span className="min-w-[14rem] flex-1 font-bold">{c.name}</span>
                <Badge tone={c.tone}>{c.status}</Badge>
                <span className="w-full text-sm text-muted sm:w-auto sm:basis-full">{c.detail}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          title="Orari programmati"
          right={
            <div className="flex flex-wrap gap-2">
              <form action={checkNow}>
                <SubmitButton>Controlla ora</SubmitButton>
              </form>
              <form action={forceImport}>
                <SubmitButton variant="ghost">Forza reimportazione</SubmitButton>
              </form>
            </div>
          }
        >
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat
              label="Ultimo controllo"
              value={
                <Badge tone={RUN_TONE[dataset.lastStatus ?? ''] ?? 'muted'}>
                  {RUN_LABEL[dataset.lastStatus ?? ''] ?? 'Mai'}
                </Badge>
              }
              sub={`${fmt(dataset.lastCheckAt)} · ${ago(dataset.lastCheckAt)}`}
            />
            <Stat label="Ultima importazione" value={fmt(dataset.importedAt)} sub={ago(dataset.importedAt)} />
            <Stat label="Prossima esecuzione" value={fmt(nextRun())} sub="ogni giorno alle 2:00 (Milano)" />
            <Stat
              label="Feed attivo"
              value={`v${dataset.feedVersion || '—'}`}
              sub={
                daysLeft == null
                  ? '—'
                  : daysLeft < 0
                    ? `scaduto il ${dataset.validTo}`
                    : `valido fino al ${dataset.validTo} (${daysLeft} gg)`
              }
            />
            <Stat label="Fermate" value={dataset.stopCount ?? '—'} />
            <Stat label="Linee" value={dataset.routeCount ?? '—'} />
            <Stat label="Versione attiva" value={dataset.scheduleVersion ?? '—'} />
            <Stat
              label="Ultimo esito OK"
              value={lastSuccess ? RUN_LABEL[lastSuccess.status ?? ''] : '—'}
              sub={lastSuccess ? ago(lastSuccess.startedAt) : 'nessuno'}
            />
          </div>
          {dataset.lastMessage && <p className="mt-4 text-sm text-muted">{dataset.lastMessage}</p>}
          {daysLeft != null && daysLeft <= 3 && (
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-warn/10 px-4 py-3 text-sm text-warn">
              <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
              Il feed attivo scade a breve: verifica che il Comune abbia pubblicato una nuova versione.
            </p>
          )}
          <p className="mt-4 text-sm text-muted">
            Sveglie del pianificatore negli ultimi 3 giorni (UTC):{' '}
            <span className="font-semibold text-white">
              {wakeupHours.length ? wakeupHours.join(', ') : 'nessuna registrata (le esecuzioni pianificate partono solo sul sito pubblicato)'}
            </span>
          </p>
        </Card>

        <Card title={`Esecuzioni importazione · ${runs.totalDocs}`}>
          {runs.docs.length === 0 ? (
            <p className="text-muted">Nessuna esecuzione registrata.</p>
          ) : (
            <div className="-mx-2 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th className="px-2 py-2 font-semibold">Inizio (Milano)</th>
                    <th className="px-2 py-2 font-semibold">Origine</th>
                    <th className="px-2 py-2 font-semibold">Esito</th>
                    <th className="px-2 py-2 font-semibold">Durata</th>
                    <th className="px-2 py-2 font-semibold">Dettagli</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/70">
                  {runs.docs.map((r) => {
                    const s = (r.stats ?? {}) as Record<string, unknown>
                    const stale = staleRunning.includes(r)
                    return (
                      <tr key={r.id} className="align-top">
                        <td className="whitespace-nowrap px-2 py-2.5 tabular-nums">
                          {fmt(r.startedAt)}
                          <span className="block text-xs text-muted">{String(s.utc ?? '')} UTC</span>
                        </td>
                        <td className="px-2 py-2.5">{r.trigger === 'manual' ? 'Manuale' : 'Pianificato'}</td>
                        <td className="px-2 py-2.5">
                          <Badge tone={stale ? 'error' : (RUN_TONE[r.status ?? ''] ?? 'muted')}>
                            {stale ? 'Interrotto' : (RUN_LABEL[r.status ?? ''] ?? r.status)}
                          </Badge>
                        </td>
                        <td className="whitespace-nowrap px-2 py-2.5 tabular-nums">{ms(r.durationMs)}</td>
                        <td className="px-2 py-2.5">
                          <span className="text-white/85">{r.summary}</span>
                          {s.downloadMB != null && (
                            <span className="mt-0.5 block text-xs tabular-nums text-muted">
                              download {String(s.downloadMB)} MB in {ms(s.downloadMs as number)} · elaborazione{' '}
                              {ms(s.parseMs as number)} · scrittura {ms(s.writeMs as number)} · memoria {String(s.memoryMB)} MB · blocco max{' '}
                              {String(s.largestChunkKB)} KB
                            </span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card title="Coda job">
            {jobs.docs.length === 0 ? (
              <p className="text-muted">Nessun job in coda. I job completati vengono rimossi automaticamente.</p>
            ) : (
              <ul className="divide-y divide-line text-sm">
                {jobs.docs.map((j) => {
                  const err = [...(j.log ?? [])].reverse().find((l) => l.state === "failed")?.error as { message?: string } | undefined
                  return (
                    <li key={j.id} className="py-2.5 first:pt-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold">{j.taskSlug}</span>
                        <Badge tone={j.hasError ? 'error' : j.processingUntil ? 'warn' : 'muted'}>
                          {j.hasError ? 'Fallito' : j.processingUntil ? 'In esecuzione' : 'In attesa'}
                        </Badge>
                        <span className="text-muted">tentativi {j.totalTried ?? 0}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-muted">creato {fmt(j.createdAt)}</p>
                      {err?.message && <p className="mt-1 text-xs text-red-300">{err.message}</p>}
                    </li>
                  )
                })}
              </ul>
            )}
          </Card>

          <Card title="Utilizzo e runtime">
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Utenti" value={userCount.totalDocs} sub={`${adminCount.totalDocs} amministratori`} />
              <Stat label="Preferiti salvati" value={favTotal} sub="su tutti gli account" />
              <Stat label="Memoria processo" value={`${Math.round(mem.rss / 1e6)} MB`} sub={`heap ${Math.round(mem.heapUsed / 1e6)} MB`} />
              <Stat label="Uptime istanza" value={`${Math.round(process.uptime() / 60)} min`} sub={`Node ${process.version}`} />
              <Stat label="Ambiente" value={process.env.NODE_ENV ?? '—'} sub={process.env.AWS_REGION ?? 'locale'} />
              <Stat label="Log (30 gg)" value={logs.totalDocs} sub="con i filtri attuali" />
            </div>
          </Card>
        </div>

        <section id="log" className="scroll-mt-24">
          <Card
            title="Log"
            right={
              <div className="flex flex-wrap gap-1.5 text-xs font-bold">
                {[undefined, 'error', 'warn', 'info'].map((l) => (
                  <Link
                    key={l ?? 'all-l'}
                    href={filterLink('livello', l)}
                    className={`rounded-lg px-2.5 py-1.5 transition ${livello === l ? 'bg-accent text-ink' : 'bg-ink text-muted hover:text-white'}`}
                  >
                    {l ? { error: 'Errori', warn: 'Avvisi', info: 'Info' }[l] : 'Tutti i livelli'}
                  </Link>
                ))}
                <span className="mx-1 w-px bg-line" />
                {[undefined, 'import', 'realtime', 'auth'].map((o) => (
                  <Link
                    key={o ?? 'all-o'}
                    href={filterLink('origine', o)}
                    className={`rounded-lg px-2.5 py-1.5 transition ${origine === o ? 'bg-accent text-ink' : 'bg-ink text-muted hover:text-white'}`}
                  >
                    {o ? SOURCE_LABEL[o] : 'Tutte le origini'}
                  </Link>
                ))}
              </div>
            }
          >
            {logs.docs.length === 0 ? (
              <p className="text-muted">Nessun evento registrato.</p>
            ) : (
              <ul className="divide-y divide-line/70 font-mono text-[13px]">
                {logs.docs.map((l) => (
                  <li key={l.id} className="py-2">
                    <details className="group">
                      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="tabular-nums text-muted">{fmt(l.createdAt)}</span>
                        <Badge tone={LEVEL_TONE[l.level ?? ''] ?? 'muted'}>{l.level}</Badge>
                        <span className="text-muted">{SOURCE_LABEL[l.source ?? ''] ?? l.source}</span>
                        <span className="min-w-0 flex-1 font-sans text-sm text-white/90">{l.message}</span>
                      </summary>
                      {l.details != null && (
                        <pre className="mt-2 overflow-x-auto rounded-xl bg-ink p-3 text-xs text-white/70">
                          {JSON.stringify(l.details, null, 2)}
                        </pre>
                      )}
                    </details>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>
      </main>
    </div>
  )
}
