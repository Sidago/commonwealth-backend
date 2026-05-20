FROM node:24-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# ── Install all deps (needed for build) ───────────────────────────────────────
FROM base AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# ── Production image ───────────────────────────────────────────────────────────
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=6201

# Install production dependencies only
COPY --from=builder /app/package.json      ./package.json
COPY --from=builder /app/pnpm-lock.yaml    ./pnpm-lock.yaml
COPY --from=builder /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
RUN pnpm install --prod --frozen-lockfile

# Copy compiled server output
COPY --from=builder /app/dist     ./dist
# Copy admin panel build (strapi build outputs here)
COPY --from=builder /app/build    ./build
# Static public files and favicon
COPY --from=builder /app/public   ./public
COPY --from=builder /app/favicon.png ./favicon.png

EXPOSE 6201
CMD ["node_modules/.bin/strapi", "start"]
