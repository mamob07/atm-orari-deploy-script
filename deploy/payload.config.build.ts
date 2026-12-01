/**
 * Payload Config per BUILD ONLY (usa dummy adapter, no DB)
 * Questo file viene usato SOLO durante il build Docker
 */
import path from 'path'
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
  collections: {
    admins: {
      slug: 'admins',
      admin: { useAsTitle: 'email' },
      access: { read: () => true, create: () => true, update: () => true, delete: () => true },
      fields: [
        { name: 'email', type: 'email', required: true },
        { name: 'password', type: 'password', required: true },
        { name: 'roles', type: 'select', hasMany: true, options: ['admin', 'editor'] }
      ]
    }
  },
  globals: {},
  versions: {},
  migrate: async () => {},
  push: async () => {},
  migrationDir: path.resolve(dirname, 'migrations'),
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

export default {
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

  // Database: usa adapter dummy per il build (nessuna connessione DB)
  db: {
    name: 'dummy',
    connect: async () => {},
    disconnect: async () => {},
    init: async () => {},
    dropDatabase: async () => {},
    collections: {
      admins: {
        slug: 'admins',
        admin: { useAsTitle: 'email' },
        access: { read: () => true, create: () => true, update: () => true, delete: () => true },
        fields: [
          { name: 'email', type: 'email', required: true },
          { name: 'password', type: 'password', required: true },
          { name: 'roles', type: 'select', hasMany: true, options: ['admin', 'editor'] }
        ]
      }
    },
    globals: {},
    versions: {},
    migrate: async () => {},
    push: async () => {},
    migrationDir: path.resolve(dirname, 'migrations'),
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
  },

  editor: {
    lexical: true
  },

  collections: [], // Nessuna collezione durante il build

  globals: [], // Nessun global durante il build

  jobs: {
    tasks: [],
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

  plugins: [],

  secret: process.env.PAYLOAD_SECRET || 'build-secret',

  serverURL: 'http://localhost:3000',

  cors: ['http://localhost:3000'].filter(Boolean),

  csrf: ['http://localhost:3000'].filter(Boolean),
});