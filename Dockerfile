# ============================================================
# Multi-stage Dockerfile for C4Panel (SvelteKit + Node adapter)
# ============================================================

# --- Stage 1: Install dependencies ---
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY prisma ./prisma/
RUN pnpm install --frozen-lockfile --prod=false

# --- Stage 2: Build ---
FROM node:20-alpine AS build
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma client
RUN pnpm db:generate

# Build the SvelteKit app (outputs to build/)
RUN pnpm build

# Remove dev dependencies to slim the final image
RUN pnpm prune --prod

# --- Stage 3: Production runtime ---
FROM node:20-alpine AS run
RUN apk add --no-cache curl
RUN corepack enable && corepack prepare pnpm@latest --activate

# Non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S c4panel -u 1001

WORKDIR /app

# Copy built app and production node_modules
COPY --from=build --chown=c4panel:nodejs /app/build ./build
COPY --from=build --chown=c4panel:nodejs /app/node_modules ./node_modules
COPY --from=build --chown=c4panel:nodejs /app/package.json ./package.json
COPY --from=build --chown=c4panel:nodejs /app/prisma ./prisma

USER c4panel

EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

# Run migrations then start the server
CMD ["sh", "-c", "npx prisma migrate deploy && node build/index.js"]
