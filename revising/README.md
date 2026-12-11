# Revising: NestJS + Prisma + PostgreSQL

A revision project following the course: NestJS 12 (ES modules) with Prisma ORM 7 on PostgreSQL.

## Stack

- NestJS 12, TypeScript, ES modules (`"type": "module"`)
- Prisma ORM 7 with the `@prisma/adapter-pg` driver adapter
- `@nestjs/config` for environment variables
- `@nestjs/jwt` for access tokens, `argon2` for password hashing
- `class-validator` + a global `ValidationPipe` for request bodies
- pnpm, oxlint, Prettier, Vitest

## Run it

You need Node.js 24, pnpm and a local PostgreSQL.

```bash
cd nest/revising
pnpm install
cp .env.example .env          # then set your Postgres password and a JWT_SECRET
pnpm prisma migrate dev --config prisma7.config.ts
pnpm prisma generate --config prisma7.config.ts
pnpm start:dev
```

The app runs at http://localhost:5000, with interactive API docs (Swagger UI) at http://localhost:5000/swagger.

## API

| Method | Path | Body | Returns |
|---|---|---|---|
| GET | `/users` | | all users |
| POST | `/auth/register` | `fullname`, `phone` (+998…), `password` (6+), optional `role` (`admin`/`teacher`/`student`) | `201` + `accessToken` (1 h); `409` if the phone is taken; `400` on invalid input |

## Structure

```
prisma/              schema and migrations
prisma7.config.ts    Prisma CLI config (pass --config to every prisma command)
generated/prisma/    generated Prisma client (git-ignored; made by `prisma generate`)
src/core/db/         PrismaModule (global) and PrismaService
src/modules/auth/    register endpoint, DTO, JWT setup
src/                 app module, controller, service
```

The Prisma client lives outside `src`, so `tsconfig.build.json` compiles both `src` and `generated`
and the build entry point is `dist/src/main.js`.

## Status

- Done: Nest app, Prisma connected to PostgreSQL, `User` model with a `Roles` enum, `POST /auth/register`.
- Swagger docs at `/swagger`; DTOs are documented automatically by the `@nestjs/swagger` CLI plugin (`nest-cli.json`).
- Next: login.
