# ---- Builder ----
FROM node:20-slim AS builder
RUN apt-get update -y && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*
RUN corepack enable
WORKDIR /repo

# Copy the whole monorepo (root .dockerignore keeps it lean)
COPY . .

# Install only the API project and its workspace dependencies
RUN pnpm install --filter @com/api...

# Generate Prisma client and compile the Nest app
RUN pnpm --filter @com/api exec prisma generate
RUN pnpm --filter @com/api run build

# ---- Runner ----
FROM node:20-slim AS runner
RUN apt-get update -y && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*
RUN corepack enable
ENV NODE_ENV=production
WORKDIR /repo

COPY --from=builder /repo ./

WORKDIR /repo/apps/api
EXPOSE 3000

# Sync schema to the database, then start the API (which seeds on first boot)
CMD ["sh", "-c", "pnpm exec prisma db push --skip-generate && node dist/main.js"]
