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

# Copy node_modules from builder — pnpm build writes the compiled admin UI
# into node_modules/@strapi/admin/dist/…/build/, so a fresh install loses it.
COPY --from=builder /app/node_modules  ./node_modules
COPY --from=builder /app/package.json  ./package.json

# Copy compiled server output
COPY --from=builder /app/dist          ./dist
COPY --from=builder /app/dist/config   ./config
COPY --from=builder /app/public        ./public
COPY --from=builder /app/favicon.png   ./favicon.png

EXPOSE 6201
CMD ["node_modules/.bin/strapi", "start"]
