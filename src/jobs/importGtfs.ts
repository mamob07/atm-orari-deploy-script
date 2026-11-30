import type { TaskConfig } from 'payload'
import { runImport } from '../lib/gtfs-import'

/**
 * Nightly timetable refresh at 02:00 Europe/Rome.
 *
 * The platform scheduler evaluates cron expressions without a timezone, so the
 * task is scheduled at 00:00, 01:00 and 02:00 and only proceeds when it is
 * 2 a.m. in Milan. This covers both CET/CEST (UTC scheduler) and a scheduler
 * already running in local time. Every wake-up is recorded in `import-runs`.
 *
 * Manual runs (queued from /debug) pass `manual` to skip the time window and
 * `force` to re-import even when the feed version did not change.
 */
export const importGtfsTask: TaskConfig<'importGtfs'> = {
  slug: 'importGtfs',
  label: 'Aggiorna orari ATM',
  retries: 2,
  schedule: [
    { cron: '0 0 * * *', queue: 'default' },
    { cron: '0 1 * * *', queue: 'default' },
    { cron: '0 2 * * *', queue: 'default' },
  ],
  inputSchema: [
    { name: 'manual', type: 'checkbox' },
    { name: 'force', type: 'checkbox' },
  ],
  outputSchema: [
    { name: 'status', type: 'text' },
    { name: 'message', type: 'text' },
  ],
  handler: async ({ input, req }) => {
    const manual = Boolean(input?.manual || input?.force)
    const result = await runImport(req.payload, {
      trigger: manual ? 'manual' : 'scheduled',
      force: Boolean(input?.force),
      ignoreWindow: manual,
    })
    return { output: result }
  },
}
