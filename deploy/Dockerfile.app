# ============================================================
# Dockerfile per Next.js + Payload CMS (standalone output)
# USA ARTIFACT PRE-BUILT DA GITHUB ACTIONS
# ============================================================
FROM node:26-alpine AS base

# Installa dipendenze sistema necessarie + corepack + pnpm compatibile
RUN apk add --no-cache \
    libc6-compat \
    python3 \
    make \
    g++ \
    && npm install -g corepack \
    && corepack enable pnpm \
    && corepack prepare pnpm@10 --activate

WORKDIR /app

# ============================================================
# STAGE 1: Install SOLO dipendenze produzione
# ============================================================
FROM base AS deps

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Installa solo dipendenze produzione (più veloce, niente devDependencies)
RUN pnpm install --frozen-lockfile --prod

# ============================================================
# STAGE 2: Runner - copia artifact pre-built
# ============================================================
FROM base AS runner

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Crea utente non-root
RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

WORKDIR /app

# Copia node_modules di produzione
COPY --from=deps --chown=nextjs:nodejs /app/node_modules ./node_modules

# Copia artifact PRE-BUILT da GitHub Actions (generati in CI con DB access)
# Questi file vengono generati dal workflow build-payload.yml e committati
COPY --chown=nextjs:nodejs .next/standalone ./
COPY --chown=nextjs:nodejs .next/static ./.next/static
COPY --chown=nextjs:nodejs public ./public

# Copia config Payload e tipi TypeScript necessari a runtime
COPY --chown=nextjs:nodejs src/payload.config.ts ./src/payload.config.ts
COPY --chown=nextjs:nodejs src/payload-types.ts ./src/payload-types.ts
COPY --chown=nextjs:nodejs src/collections ./src/collections
COPY --chown=nextjs:nodejs src/globals ./src/globals
COPY --chown=nextjs:nodejs src/lib ./src/lib
COPY --chown=nextjs:nodejs src/components ./src/components
COPY --chown=nextjs:nodejs src/app ./src/app

USER nextjs

EXPOSE 3001

ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

# Healthcheck endpoint
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3001/api/health || exit 1

CMD ["node", "server.js"]