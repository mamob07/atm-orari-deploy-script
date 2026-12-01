import path from 'path'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { s3Storage } from '@payloadcms/storage-s3'

import { Admins } from '../src/collections/Admins'
import { Media } from '@/collections/Media'
import { Folders } from '@/collections/Folders'
import { Tags } from '@/collections/Tags'
import { TimetableChunks } from '@/collections/TimetableChunks'
import { Users } from '@/collections/Users'
import { ImportRuns } from '@/collections/ImportRuns'
import { AppLogs } from '@/collections/AppLogs'
import { TimetableDataset } from '@/globals/TimetableDataset'
import { importGtfsTask } from '@/jobs/importGtfs'
import { cmsWriter, monitoringRead } from '@/access/roles'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseUri = process.env.DATABASE_URI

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
    user: 'admins',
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

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI!,
    },
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),

  editor: lexicalEditor(),

  collections: [
    Admins,
    Media,
    Folders,
    Tags,
    TimetableChunks,
    Users,
    ImportRuns,
    AppLogs,
  ],

  globals: [TimetableDataset],
  jobs: {
    tasks: [importGtfsTask],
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
    supportedLanguages: { en: 'en' },
  },
  plugins: [
    s3Config ? s3Storage(s3Config) : null,
    mcpPlugin(),
  ].filter(Boolean),
  secret: process.env.PAYLOAD_SECRET || 'build-secret',
  serverURL: 'http://localhost:3000',
  cors: ['http://localhost:3000'].filter(Boolean),
  csrf: ['http://localhost:3000'].filter(Boolean),
})