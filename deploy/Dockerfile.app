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
ENV BUILD_STAGE=builder

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Usa config produzione (non Figma) per build standalone
COPY deploy/payload.config.production.ts ./src/payload.config.ts

# Genera tipi Payload (necessario per build)
RUN DATABASE_URI="${DATABASE_URI}" pnpm payload generate:types

# Build Next.js con output standalone (config build inline - no DB)
ENV NEXT_TELEMETRY_DISABLED=1
RUN node -e "const fs=require('fs');const f='./src/payload.config.ts';const c=`import path from 'path'\nimport { lexicalEditor } from '@payloadcms/richtext-lexical'\nimport { buildConfig } from 'payload'\nimport { en as adminLanguage } from '@payloadcms/translations/languages/en'\nimport { fileURLToPath } from 'url'\nimport { mcpPlugin } from '@payloadcms/plugin-mcp'\nimport { s3Storage } from '@payloadcms/storage-s3'\n\nimport { Admins } from '../src/collections/Admins'\nimport { Media } from '../src/collections/Media'\nimport { Folders } from '../src/collections/Folders'\nimport { Tags } from '../src/collections/Tags'\nimport { TimetableChunks } from '../src/collections/TimetableChunks'\nimport { Users } from '../src/collections/Users'\nimport { ImportRuns } from '../src/collections/ImportRuns'\nimport { AppLogs } from '../src/collections/AppLogs'\nimport { TimetableDataset } from '../src/globals/TimetableDataset'\nimport { importGtfsTask } from '../src/jobs/importGtfs'\nimport { cmsWriter, monitoringRead } from '../src/access/roles'\n\nconst filename = fileURLToPath(import.meta.url)\nconst dirname = path.dirname(filename)\n\nconst dummyAdapter = {\n  name: 'dummy',\n  connect: async () => {},\n  disconnect: async () => {},\n  init: async () => {},\n  dropDatabase: async () => {},\n  collections: {},\n  globals: {},\n  versions: {},\n  migrate: async () => {},\n  push: async () => {},\n  migrationDir: path.resolve(dirname, 'migrations'),\n  findGlobal: async () => null,\n  find: async () => ({ docs: [], totalDocs: 0, limit: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }),\n  findByID: async () => null,\n  create: async () => ({}),\n  update: async () => ({}),\n  updateGlobal: async () => ({}),\n  delete: async () => {},\n  count: async () => 0,\n  countGlobal: async () => 0,\n  findVersion: async () => null,\n  findVersions: async () => ({ docs: [], totalDocs: 0, limit: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }),\n  deleteVersion: async () => {},\n}\n\nexport default {\n  admin: { user: 'admins', constrainWidth: true, dashboard: { widgets: [], defaultLayout: [] }, importMap: { baseDir: '/app/src' } },\n  db: { name: 'dummy', connect: async () => {}, disconnect: async () => {}, init: async () => {}, dropDatabase: async () => {}, collections: {}, globals: {}, versions: {}, migrate: async () => {}, push: async () => {}, migrationDir: '/app/src/migrations', findGlobal: async () => null, find: async () => ({ docs: [], totalDocs: 0, limit: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }), findByID: async () => null, create: async () => ({}), update: async () => ({}), updateGlobal: async () => ({}), delete: async () => {}, count: async () => 0, countGlobal: async () => 0, findVersion: async () => null, findVersions: async () => ({ docs: [], totalDocs: 0, limit: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }), deleteVersion: async () => {} },\n  editor: { lexical: true },\n  collections: [],\n  globals: [],\n  jobs: { tasks: [] },\n  typescript: { outputFile: '/app/src/payload-types.ts' },\n  localization: { locales: [{ code: 'en', label: 'English' }], fallback: true, defaultLocale: 'en' },\n  i18n: { fallbackLanguage: 'en', supportedLanguages: { en: 'en' } },\n  plugins: [],\n  secret: 'build-secret',\n  serverURL: 'http://localhost:3000',\n  cors: ['http://localhost:3000'],\n  csrf: ['http://localhost:3000'],\n};"fs.writeFileSync('./src/payload.config.ts', c);" && pnpm run build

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