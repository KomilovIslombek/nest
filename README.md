# NestJS Learning

My NestJS lessons, one folder per lesson. Each folder is a separate app with its own README.

| Lesson | Topic | Status |
| --- | --- | --- |
| [Lesson 1](lesson-1) | Users API: modules, controllers, services, validation | In progress |
| [Revising](revising) | NestJS + Prisma 7 + PostgreSQL (pnpm, ES modules) | In progress |

## Run a lesson

You need Node.js 24 and Yarn 1.

```bash
git clone https://github.com/KomilovIslombek/nest.git
cd nest/lesson-1
yarn install
cp .env.example .env
yarn start:dev
```

The app runs at http://localhost:3000.

## How this repo is organised

- `main` holds the starting code and finished lessons.
- Each lesson is built on its own branch (`lesson-1`, `lesson-2`, ...).
- A finished lesson is merged through a pull request and tagged (`lesson-1-done`).
