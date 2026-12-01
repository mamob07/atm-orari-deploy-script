# ============================================================
# Dockerfile per Next.js + Payload CMS (standalone output)
# ============================================================
FROM node:26-alpine AS base

RUN apk add --no-cache \
    libc6-compat \
    python3 \
    make \
    g++

RUN npm install -g corepack && corepack enable pnpm && corepack prepare pnpm@10 --activate

WORKDIR /app

# ============================================================
# STAGE 1: Install dependencies
# ============================================================
FROM base AS deps

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY .figma/ .figma/

RUN pnpm install --frozen-lockfile --prod=false
RUN pnpm add @payloadcms/db-postgres@4.0.0-beta.11 pg @payloadcms/storage-s3@4.0.0-beta.11 @aws-sdk/client-s3

# ============================================================
# STAGE 2: Generate Payload types & build
# ============================================================
FROM base AS builder

ARG DATABASE_URI
ENV DATABASE_URI=${DATABASE_URI}

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# 1. Config produzione (postgresAdapter) per generate:types
COPY deploy/payload.config.production.ts ./src/payload.config.ts
RUN DATABASE_URI="postgres://atm_user:Wiy3lXjdBOEYdJzICZ8rCnwjR%2B56Je5rzf25ohVaCds%3D@postgres:5432/atm_db?schema=public" pnpm payload generate:types

# 2. Config build (dummy adapter) per pnpm run build
COPY deploy/payload.config.build.ts ./src/payload.config.ts

# Debug: verifica config copiato
RUN echo "=== VERIFICA BUILD CONFIG ===" && cat ./src/payload.config.ts

ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm run build

# ============================================================
# STAGE 3: Production runner
# ============================================================
FROM base AS runner

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

WORKDIR /app

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

COPY deploy/payload.config.production.ts ./src/payload.config.ts

USER nextjs
EXPOSE 3001
ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3001/api/health || exit 1

CMD ["node", "server.js"]