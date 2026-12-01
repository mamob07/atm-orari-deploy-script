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

# Build Next.js con output standalone (forza dummy adapter via node)
ENV NEXT_TELEMETRY_DISABLED=1
RUN node -e "const fs=require('fs');const f='./src/payload.config.ts';const c=fs.readFileSync(f,'utf8');fs.writeFileSync(f,c.replace(/process\\.env\\.BUILD_STAGE === 'builder'/g,'true'));" && pnpm run build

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

# Copia config Payload e file necessari runtime
COPY --from=builder --chown=nextjs:nodejs /app/src/payload.config.ts ./src/payload.config.ts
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