# Client Order Management

Monorepo for a client & order management system.

- **apps/web** — React + Vite + Tailwind + shadcn/ui frontend (the original mockup, now wired to the API).
- **apps/api** — NestJS REST API backed by PostgreSQL via Prisma ORM.
- **packages/shared** — TypeScript types shared by frontend and backend.

The API and PostgreSQL run in Docker; the frontend runs locally with Vite.

## Stack

| Layer    | Tech                                            |
| -------- | ----------------------------------------------- |
| Frontend | React 18, Vite 6, Tailwind 4, shadcn/ui, react-router |
| Backend  | NestJS 10, Prisma 5, class-validator            |
| Database | PostgreSQL 16                                    |
| Tooling  | pnpm workspaces, Docker Compose                 |

## Prerequisites

- [Docker](https://www.docker.com/) + Docker Compose
- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+ (`corepack enable`)

## Quick start

```bash
# 1. Copy environment defaults (works out of the box)
cp .env.example .env

# 2. Start PostgreSQL + the API in Docker
#    (builds the API image, applies the schema, seeds initial data)
docker compose up -d --build

# 3. Install workspace dependencies and run the frontend
pnpm install
pnpm dev:web
```

- Frontend: http://localhost:5173
- API: http://localhost:3000/api
- PostgreSQL: localhost:5432

The database is seeded automatically on the API's first boot with the sample
clients and orders from the original mockup.

## Useful scripts (run from the repo root)

```bash
pnpm dev:web          # run the Vite frontend
pnpm dev:api          # run the API locally in watch mode (needs Postgres up)
pnpm build            # build all packages
pnpm db:up            # docker compose up -d --build
pnpm db:down          # docker compose down
pnpm db:logs          # follow API container logs
pnpm prisma:studio    # open Prisma Studio (from apps/api)
```

## API endpoints

Base path: `/api`

| Method | Path                    | Description                  |
| ------ | ----------------------- | ---------------------------- |
| GET    | `/clients`              | List clients                 |
| POST   | `/clients`              | Create a client              |
| GET    | `/clients/:id`          | Get a client                 |
| PATCH  | `/clients/:id`          | Update a client              |
| DELETE | `/clients/:id`          | Delete a client (+ its orders) |
| GET    | `/orders`               | List orders                  |
| POST   | `/orders`               | Create an order              |
| GET    | `/orders/:id`           | Get an order                 |
| PATCH  | `/orders/:id/status`    | Update delivery status       |
| DELETE | `/orders/:id`           | Delete an order              |
| GET    | `/dashboard/stats`      | Aggregate dashboard counts   |

## Running the API locally (without Docker)

Keep Postgres running in Docker, then:

```bash
cd apps/api
cp .env.example .env   # DATABASE_URL points at localhost:5432
pnpm prisma:generate
pnpm prisma:push       # sync schema
pnpm start:dev
```

## Environment variables

Root `.env` (used by Docker Compose):

| Variable        | Default                                                              |
| --------------- | ------------------------------------------------------------------- |
| POSTGRES_USER   | `postgres`                                                          |
| POSTGRES_PASSWORD | `postgres`                                                        |
| POSTGRES_DB     | `order_management`                                                  |
| POSTGRES_PORT   | `5432`                                                              |
| API_PORT        | `3000`                                                              |
| DATABASE_URL    | `postgresql://postgres:postgres@db:5432/order_management?schema=public` |
| CORS_ORIGIN     | `http://localhost:5173`                                             |

`apps/web/.env` (optional): `VITE_API_URL=http://localhost:3000/api`
