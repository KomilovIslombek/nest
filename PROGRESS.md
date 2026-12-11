# Progress

**Current step:** Lesson 1, on branch `lesson-1` (pull request open as a draft).

## Roadmap

| Lesson | Status |
| --- | --- |
| Lesson 1: users API | In progress |
| Revising: Nest + Prisma + Postgres | In progress (branch `revising`, draft PR) |

## Left to do in lesson 1

- Write the DTO class in `src/dto/user.dto.ts`
- Finish `POST /users` (the service call is commented out)
- Stop `GET /users/:id` from returning the password

## Decisions

- One repo for all lessons, one folder per lesson.
- One branch and one pull request per lesson; tag `lesson-N-done` after merging.
- `revising/` uses pnpm (not Yarn) and keeps the Prisma client in `generated/` outside `src`, like the course.

## Done

- 2026-12-03: repo set up, lesson 1 history moved in.
- 2026-12-10: `revising` app set up: Prisma 7 connected to PostgreSQL, build fixed for `generated/` outside `src`.
- 2026-12-11: `revising` register endpoint: argon2 hashing, JWT access token, validation, `role` column migration. `@prisma/client` added to package.json (pnpm had pruned it).
- 2026-12-11: `revising` Swagger UI at `/swagger` with bearer auth; DTO schemas come from the CLI plugin.
- 2026-12-11: `revising` login + refresh tokens (separate secret, 7 days, hashed in `User.refreshToken`, rotated on every refresh). Access token now 15 min.
- 2026-12-11: `revising` JwtAuthGuard (Bearer access token, no Passport), `@CurrentUser()` decorator, `POST /auth/logout` (clears the stored refresh token).
