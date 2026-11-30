/**
 * Payload Config per Produzione Standalone (senza @payloadcms/figma)
 *
 * Copia questo file in src/payload.config.ts prima del build produzione,
 * oppure usa come riferimento per modificare il config esistente.
 */
import path from 'path'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { storagePlugin } from '@payloadcms/plugin-cloud-storage'
import { s3Storage } from '@payloadcms/storage-s3'

import { Admins } from '../src/collections/Admins'
import { Media } from '../src/collections/Media'
import { Folders } from '../src/collections/Folders'
import { Tags } from '../src/collections/Tags'
import { TimetableChunks } from '../src/collections/TimetableChunks'
import { Users } from '../src/collections/Users'
import { ImportRuns } from '../src/collections/ImportRuns'
import { AppLogs } from '../src/collections/AppLogs'
import { TimetableDataset } from '../src/globals/TimetableDataset'
import { importGtfsTask } from '../src/jobs/importGtfs'
import { cmsWriter, monitoringRead } from '../src/access/roles'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Database URI da env
const databaseUri = process.env.DATABASE_URI
if (!databaseUri) {
  throw new Error('DATABASE_URI environment variable is required')
}

// S3 Storage config (opzionale - commenta per usare filesystem locale)
const s3Config = process.env.S3_BUCKET ? {
  bucket: process.env.S3_BUCKET,
  region: process.env.S3_REGION || 'eu-west-1',
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },
  endpoint: process.env.S3_ENDPOINT,
  forcePathStyle: true,
} : null

export default buildConfig({
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    // Login custom (opzionale)
    // login: {
    //   logo: '/logo.svg',
    // },
  },

  // Database PostgreSQL
  db: postgresAdapter({
    pool: {
      connectionString: databaseUri,
    },
    // Migrazioni automatiche
    push: false, // Metti true solo per primo deploy, poi false
    migrationDir: path.resolve(dirname, 'migrations'),
  }),

  // Editor ricco
  editor: lexicalEditor(),

  // Collezioni
  collections: [Admins, Media, Folders, Tags, Users, TimetableChunks, ImportRuns, AppLogs],

  // Globals
  globals: [TimetableDataset],

  // Jobs (import GTFS notturno)
  jobs: {
    tasks: [importGtfsTask],
    jobsCollectionOverrides: ({ defaultJobsCollection }) => ({
      ...defaultJobsCollection,
      access: { read: monitoringRead, create: cmsWriter, update: cmsWriter, delete: cmsWriter },
    }),
  },

  // TypeScript types
  typescript: {
    outputFile: path.resolve(dirname, '../src/payload-types.ts'),
  },

  // Localizzazione
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },

  // i18n Admin
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },

  // Plugins
  plugins: [
    mcpPlugin({}),
    // S3 Storage (opzionale)
    ...(s3Config ? [
      storagePlugin({
        collections: {
          media: true,
        },
        storage: s3Storage(s3Config),
      }),
    ] : []),
  ],

  // Secret per JWT, encryption, etc.
  secret: process.env.PAYLOAD_SECRET!,

  // Server URL per email, webhook, etc.
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || process.env.FIGMA_PUBLIC_URL,

  // Cors (per admin access da browser)
  cors: [
    process.env.PAYLOAD_PUBLIC_SERVER_URL || process.env.FIGMA_PUBLIC_SERVER_URL || 'http://localhost:3000',
  ].filter(Boolean),

  // CSRF
  csrf: [
    process.env.PAYLOAD_PUBLIC_SERVER_URL || process.env.FIGMA_PUBLIC_SERVER_URL || 'http://localhost:3000',
  ].filter(Boolean),
})