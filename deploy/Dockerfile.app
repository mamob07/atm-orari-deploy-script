# ============================================================
# Dockerfile per Next.js + Payload CMS (standalone output)
# ============================================================
FROM node:26-alpine AS base

# Installa dipendenze sistema necessarie
RUN apk add --no-cache \
    libc6-compat \
    python3 \
    make \
    g++

# Installa e abilita corepack/pnpm (versione compatibile con package.json)
RUN npm install -g corepack && corepack enable pnpm && corepack prepare pnpm@10 --activate

WORKDIR /app

# ============================================================
# STAGE 1: Install dependencies
# ============================================================
FROM base AS deps

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY .figma/ .figma/

# Installa dipendenze (inclusi dev per build)
RUN pnpm install --frozen-lockfile --prod=false

# Installa dipendenze per config produzione (con versioni compatibili Payload 4.0.0-beta.11)
RUN pnpm add @payloadcms/db-postgres@4.0.0-beta.11 pg @payloadcms/storage-s3@4.0.0-beta.11 @aws-sdk/client-s3

# ============================================================
# STAGE 2: Generate Payload types & build
# ============================================================
FROM base AS builder

ARG DATABASE_URI
ENV DATABASE_URI=${DATABASE_URI}

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Installa dipendenze per config produzione (con versioni compatibili Payload 4.0.0-beta.11)
RUN pnpm add @payloadcms/db-postgres@4.0.0-beta.11 pg @payloadcms/storage-s3@4.0.0-beta.11 @aws-sdk/client-s3

# Genera tipi Payload (usa config produzione che richiede DB)
RUN DATABASE_URI="${DATABASE_URI}" pnpm payload generate:types

# Build Next.js con output standalone (config build inline - no DB)
ENV NEXT_TELEMETRY_DISABLED=1
RUN cat > ./src/payload.config.ts <<'BUILDCONFIG'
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
  admin: { user: 'admins', constrainWidth: true, dashboard: { widgets: [], defaultLayout: [] }, importMap: { baseDir: '/app/src' } },
  db: { name: 'dummy', connect: async () => {}, disconnect: async () => {}, init: async () => {}, dropDatabase: async () => {}, collections: {}, globals: {}, versions: {}, migrate: async () => {}, push: async () => {}, migrationDir: '/app/src/migrations', findGlobal: async () => null, find: async () => ({ docs: [], totalDocs: 0, limit: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }), findByID: async () => null, create: async () => ({}), update: async () => ({}), updateGlobal: async () => ({}), delete: async () => {}, count: async () => 0, countGlobal: async () => 0, findVersion: async () => null, findVersions: async () => ({ docs: [], totalDocs: 0, limit: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }), deleteVersion: async () => {} },
  editor: { lexical: true },
  collections: [],
  globals: [],
  jobs: { tasks: [] },
  typescript: { outputFile: '/app/src/payload-types.ts' },
  localization: { locales: [{ code: 'en', label: 'English' }], fallback: true, defaultLocale: 'en' },
  i18n: { fallbackLanguage: 'en', supportedLanguages: { en: 'en' } },
  plugins: [],
  secret: 'build-secret',
  serverURL: 'http://localhost:3000',
  cors: ['http://localhost:3000'],
  csrf: ['http://localhost:3000'],
}
BUILDCONFIG

ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

# ============================================================
# STAGE 3: Production runner
# ============================================================
FROM base AS runner

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Crea utente non-root
RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

WORKDIR /app

# Copia file necessari per standalone
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Copia config Payload di PRODUZIONE (non build) e file necessari runtime
COPY deploy/payload.config.production.ts ./src/payload.config.ts
COPY --from=builder --chown=nextjs:nodejs /app/src/payload-types.ts ./src/payload-types.ts
COPY --from=builder --chown=nextjs:nodejs /app/src/collections ./src/collections
COPY --from=builder --chown=nextjs:nodejs /app/src/globals ./src/globals
COPY --from=builder --chown=nextjs:nodejs /app/src/lib ./src/lib
COPY --from=builder --chown=nextjs:nodejs /app/src/components ./src/components

USER nextjs

EXPOSE 3001

ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

# Healthcheck endpoint
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3001/api/health || exit 1

CMD ["node", "server.js"]