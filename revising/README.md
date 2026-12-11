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
cp .env.example .env          # then set your Postgres password, JWT_SECRET and JWT_REFRESH_SECRET
pnpm prisma migrate dev --config prisma7.config.ts
pnpm prisma generate --config prisma7.config.ts
pnpm start:dev
```

The app runs at http://localhost:5000, with interactive API docs (Swagger UI) at http://localhost:5000/swagger.

## API

| Method | Path | Body | Returns |
|---|---|---|---|
| GET | `/users` | | all users |
| POST | `/auth/register` | `fullname`, `phone` (+998…), `password` (6+), optional `role` (`admin`/`teacher`/`student`) | `201` + tokens; `409` if the phone is taken |
| POST | `/auth/login` | `phone`, `password` | `200` + tokens; `401` on wrong phone or password |
| POST | `/auth/refresh` | `refreshToken` | `200` + a new pair of tokens; `401` if the token is invalid, expired or already used |
| POST | `/auth/logout` | none; needs `Authorization: Bearer <accessToken>` | `200`; the stored refresh token is cleared, so no refresh token of that user works any more |

"Tokens" means an `accessToken` (15 min, signed with `JWT_SECRET`) and a `refreshToken` (7 days, signed with
`JWT_REFRESH_SECRET`). Only an argon2 hash of the user's latest refresh token is stored, and every refresh
replaces it (rotation), so each refresh token works once. Invalid input returns `400` on every route.

## Structure

```
prisma/              schema and migrations
prisma7.config.ts    Prisma CLI config (pass --config to every prisma command)
generated/prisma/    generated Prisma client (git-ignored; made by `prisma generate`)
src/core/db/         PrismaModule (global) and PrismaService
src/modules/auth/    register/login/refresh/logout, DTOs, JWT setup, JwtAuthGuard, @CurrentUser()
src/                 app module, controller, service
```

The Prisma client lives outside `src`, so `tsconfig.build.json` compiles both `src` and `generated`
and the build entry point is `dist/src/main.js`.

## Status

- Done: Nest app, Prisma connected to PostgreSQL, `User` model with a `Roles` enum, register.
- Swagger docs at `/swagger`; DTOs are documented automatically by the `@nestjs/swagger` CLI plugin (`nest-cli.json`).
- Login and refresh tokens with rotation.
- `JwtAuthGuard` (`src/modules/auth/guards/`) protects a route with `@UseGuards(JwtAuthGuard)`; `@CurrentUser()` gives the handler the token payload `{ sub, role }`. Logout uses both.
- Next: a roles guard (e.g. admin-only routes).
