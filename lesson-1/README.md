# Lesson 1: Users API

A small NestJS API that keeps users in a JSON file (`db/users.json`).

**Status:** in progress

## Topics

- Modules, controllers, services and dependency injection
- Route parameters and `ParseIntPipe`
- Reading and writing files
- `ValidationPipe` and DTOs (in progress)

## Run

```bash
yarn install
cp .env.example .env
yarn start:dev
```

## API

| Method | Path | What it does | Status |
| --- | --- | --- | --- |
| GET | `/users` | All users, without passwords | Built |
| GET | `/users/:id` | One user by id; 404 if not found | Built |
| POST | `/users` | Create a user | In progress |

The users in `db/users.json` are made-up sample data.
