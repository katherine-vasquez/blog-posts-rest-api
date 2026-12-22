# Blog Posts REST API

A REST API for a blog with authors, posts, and comments. Built with Node.js, Express, and PostgreSQL, with interactive OpenAPI documentation and integration tests that run against a real database.

## Features

- Create, read, update, and delete authors and posts
- Add comments, and list them all or by post
- List every post by one author
- Input errors return a clear 400 response, and server errors never expose database details
- Parameterized SQL queries
- Interactive documentation with Swagger UI at `/api-docs`

## Tech stack

Node.js, Express 5, PostgreSQL, node-postgres (`pg`), Swagger UI, Jest, and Supertest.

## Getting started

You need Node.js 20 or later and PostgreSQL.

```bash
git clone https://github.com/katherine-vasquez/blog-posts-rest-api.git
cd blog-posts-rest-api
npm install
cp .env.example .env
```

Fill in `.env`:

| Variable | Example |
|---|---|
| `DB_USER` | `postgres` |
| `DB_PASSWORD` | Your local password |
| `DB_HOST` | `localhost` |
| `DB_PORT` | `5432` |
| `DB_NAME` | `blog` |
| `PORT` | `3000` (optional) |

Create the database, then load the tables and sample data:

```bash
createdb blog
psql -d blog -f src/db/setup.sql
psql -d blog -f src/db/seed.sql
```

Start the server:

```bash
npm run dev
```

Open http://localhost:3000/api-docs to try the API.

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/authors` | List authors |
| GET | `/authors/:id` | Get one author |
| POST | `/authors` | Create an author |
| PUT | `/authors/:id` | Update an author |
| DELETE | `/authors/:id` | Delete an author, with their posts and comments |
| GET | `/posts` | List posts |
| GET | `/posts/:id` | Get one post |
| GET | `/posts/author/:authorId` | List an author's posts |
| POST | `/posts` | Create a post |
| PUT | `/posts/:id` | Update a post |
| DELETE | `/posts/:id` | Delete a post and its comments |
| GET | `/comments` | List comments |
| GET | `/comments/post/:postId` | List a post's comments |
| POST | `/comments` | Create a comment |

Example:

```bash
curl -X POST http://localhost:3000/authors \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "email": "jane@example.com"}'
```

## Tests

The tests use the database configured in `.env` and need the sample data. They add and delete rows, so use a development database.

```bash
npm test
```

## Project structure

```
src/
  routes/        URL definitions
  controllers/   Request validation and responses
  services/      SQL queries
  middlewares/   Central error handler
  config/        OpenAPI definition used by Swagger UI
  db/            Connection, tables, and sample data
tests/           Integration tests
openapi.yaml     OpenAPI definition as a standalone file
```

Requests go through routes, controllers, and services, so SQL stays out of the HTTP code.

## Data model

An author has many posts and comments, and a post has many comments. Deleting an author or a post also deletes what depends on it.

## Current scope

The API has no authentication or pagination yet, so it is not ready for public write access.

## Author

Katherine Vásquez · [GitHub](https://github.com/katherine-vasquez)

I used AI assistance for documentation, debugging, and API structure.
