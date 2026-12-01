/**
 * Payload Config per Produzione Standalone (senza @payloadcms/figma)
 * Durante il build, usa un adapter dummy per evitare connessioni al DB
 */
import path from 'path'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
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

// Database URI da env (solo a runtime)
const databaseUri = process.env.DATABASE_URI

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

// Rileva se siamo in build (non runtime) - controlla flag esplicito
const isBuild = process.env.BUILD_STAGE === 'builder' ||
                process.env.NEXT_PHASE === 'phase-production-build' ||
                process.env.NEXT_PHASE === 'phase-production-server'

// Database URI da env (solo a runtime)
const databaseUri = process.env.DATABASE_URI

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

// Adapter dummy completo per il build (non connette al DB ma implementa l'interfaccia Payload)
const dummyAdapter = {
  name: 'dummy',
  connect: async () => {},
  disconnect: async () => {},
  init: async () => {},
  dropDatabase: async () => {},
  collections: {},
  globals: {},
  versions: {},
  migrate: async () => {},
  push: async () => {},
  migrationDir: path.resolve(dirname, 'migrations'),
  // Metodi richiesti durante il build/prerendering
  findGlobal: async () => null,
  find: async () => ({ docs: [], totalDocs: 0, limit: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }),
  findByID: async () => null,
  create: async () => ({}),
  update: async () => ({}),
  updateGlobal: async () => ({}),
  delete: async () => {},
  count: async () => 0,
  countGlobal: async () => 0,
  findVersion: async () => null,
  findVersions: async () => ({ docs: [], totalDocs: 0, limit: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }),
  deleteVersion: async () => {},
}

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
  },

  // Database: usa adapter dummy durante il build, postgres a runtime
  db: process.env.BUILD_STAGE === 'builder' ? dummyAdapter : postgresAdapter({
    pool: {
      connectionString: databaseUri!,
    },
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),

  editor: lexicalEditor(),

  collections: [Admins, Media, Folders, Tags, Users, TimetableChunks, ImportRuns, AppLogs],

  globals: [TimetableDataset],

  jobs: {
    tasks: [importGtfsTask],
    jobsCollectionOverrides: ({ defaultJobsCollection }) => ({
      ...defaultJobsCollection,
      access: { read: monitoringRead, create: cmsWriter, update: cmsWriter, delete: cmsWriter },
    }),
  },

  typescript: {
    outputFile: path.resolve(dirname, '../src/payload-types.ts'),
  },

  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },

  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },

  plugins: [
    mcpPlugin({}),
    // S3 Storage (opzionale)
    ...(s3Config ? [
      s3Storage(s3Config),
    ] : []),
  ],

  secret: process.env.PAYLOAD_SECRET!,

  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || process.env.FIGMA_PUBLIC_URL,

  cors: [
    process.env.PAYLOAD_PUBLIC_SERVER_URL || process.env.FIGMA_PUBLIC_SERVER_URL || 'http://localhost:3000',
  ].filter(Boolean),

  csrf: [
    process.env.PAYLOAD_PUBLIC_SERVER_URL || process.env.FIGMA_PUBLIC_SERVER_URL || 'http://localhost:3000',
  ].filter(Boolean),
})