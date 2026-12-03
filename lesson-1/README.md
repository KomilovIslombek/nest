# Lesson 1: Users and Teachers API

A small NestJS API that keeps users and teachers in JSON files (`db/`).

**Status:** users and teachers work; search by subject and students are not built yet

## Topics

- Modules, controllers, services and dependency injection
- Route parameters and `ParseIntPipe`
- Reading and writing files
- `ValidationPipe` and DTOs

## Run

```bash
yarn install
cp .env.example .env
yarn start:dev
```

## Test with Postman

1. Start the app.
2. In Postman, click **Import** and choose `postman/lesson-1.postman_collection.json`.
3. Run the collection in order. It deletes the data it creates.

## API

| Method | Path | What it does | Status |
| --- | --- | --- | --- |
| GET | `/users` | All users, without passwords | Built |
| GET | `/users/:id` | One user by id; 404 if not found | Built |
| POST | `/users` | Create a user; 409 if the username is taken | Built |
| PATCH | `/users/:id` | Update a user; needs both username and password | Built |
| DELETE | `/users/:id` | Delete a user | Built |
| GET | `/teachers` | All teachers | Built |
| POST | `/teachers` | Create a teacher; 409 if the name is taken | Built |
| GET | `/teachers/:id` | One teacher by id; 404 if not found | Built |
| PATCH | `/teachers/:id` | Update one or more fields; 409 if the name is taken | Built |
| DELETE | `/teachers/:id` | Delete a teacher | Built |
| - | `/teachers?subject=` | Search by subject | Planned |
| - | `/students` | Students | Planned |

The users in `db/users.json` are made-up sample data.
