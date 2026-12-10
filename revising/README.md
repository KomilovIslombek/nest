# Revising: NestJS + Prisma + PostgreSQL

A revision project following the course: NestJS 12 (ES modules) with Prisma ORM 7 on PostgreSQL.

## Stack

- NestJS 12, TypeScript, ES modules (`"type": "module"`)
- Prisma ORM 7 with the `@prisma/adapter-pg` driver adapter
- `@nestjs/config` for environment variables
- pnpm, oxlint, Prettier, Vitest

## Run it

You need Node.js 24, pnpm and a local PostgreSQL.

```bash
cd nest/revising
pnpm install
cp .env.example .env          # then put your Postgres password in DATABASE_URL
pnpm prisma migrate dev --config prisma7.config.ts
pnpm prisma generate --config prisma7.config.ts
pnpm start:dev
```

The app runs at http://localhost:5000 (`GET /users`).

## Structure

```
prisma/              schema and migrations
prisma7.config.ts    Prisma CLI config (pass --config to every prisma command)
generated/prisma/    generated Prisma client (git-ignored; made by `prisma generate`)
src/core/db/         PrismaModule (global) and PrismaService
src/                 app module, controller, service
```

The Prisma client lives outside `src`, so `tsconfig.build.json` compiles both `src` and `generated`
and the build entry point is `dist/src/main.js`.

## Status

- Done: Nest app, Prisma connected to PostgreSQL, first migration.
- Next: real user queries through Prisma.
