'use server'

import config from '@payload-config'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'
import { runImport } from '@/lib/gtfs-import'

async function requireAdmin() {
  const user = await appAuth.getUser()
  if (!user || user.role !== 'admin') redirect('/accedi')
  return user
}

async function run(force: boolean) {
  await requireAdmin()
  const payload = await getPayload({ config })
  let message: string
  try {
    const result = await runImport(payload, { trigger: 'manual', force, ignoreWindow: true })
    message = result.message
  } catch (err) {
    message = `Errore: ${err instanceof Error ? err.message : String(err)}`
  }
  redirect(`/debug?esito=${encodeURIComponent(message)}`)
}

/** Checks the Open Data portal and imports only if a new feed version exists. */
export async function checkNow() {
  await run(false)
}

/** Downloads and re-imports the current feed even if the version is unchanged. */
export async function forceImport() {
  await run(true)
}
