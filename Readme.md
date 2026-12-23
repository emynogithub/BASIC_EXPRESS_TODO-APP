# basic-express-app

A todo app REST API built with **Express 5**, **Knex** and **PostgreSQL**.
Users sign up, log in with a JWT token, and (soon) manage their own todos.

I'm building this step by step to learn, testing every step in Postman.

## Tech used

- Express 5: web server and routes
- Knex + pg: database queries and migrations (PostgreSQL)
- Joi: checks the data people send
- bcrypt: hashes passwords
- jsonwebtoken: login tokens (JWT)
- uuid: unique ids (v7)
- dotenv: reads the `.env` file

## Setup

1. Install the packages:
   ```bash
   npm install
   ```
2. Copy `.env.sample` to `.env` and fill in your values:
   ```env
   JWT_SECRET=a_long_random_text
   PG_USER=postgres
   PG_PASSWORD=your_password
   PG_HOST=localhost
   PG_PORT=5432
   PG_DBNAME=basic_express_db
   NODE_ENV=development
   ```
3. Create an empty PostgreSQL database named `basic_express_db`.
4. Create the tables:
   ```bash
   npm run migrate:latest
   ```
5. Start the server:
   ```bash
   npm run dev
   ```
   It runs at http://localhost:2309

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the server and restarts when you save a file |
| `npm start` | Starts the server once |
| `npm run migrate:latest` | Creates or updates the tables |
| `npm run migrate:rollback` | Undoes the last batch of migrations |

## Database tables

| Table | Holds |
|-------|-------|
| users | name, username, hashed password, role, status |
| addresses | street, city, state, zip code, country |
| contacts | phone and email, linked to a user and an address |
| todos | title, description, due date, priority, status, linked to a user |

## Project structure

```
src/
├── index.js          starts the server
├── auth/             signup and login
├── users/            user routes, service, repository, validation rules
├── contacts/         contact service and repository
├── address/          address service and repository
├── middlewares/      token check
├── security/         password hashing and tokens
├── exceptions/       error classes (400, 401, 404, 409, 500)
├── http/             standard response shape
├── utils/            id maker, validator helpers
└── db/               connection, table names, migrations
```

Each feature follows the same layers: **controller** (routes) → **service** (rules) → **repository** (database).

## API

Every response has the same shape:

```json
{ "data": { }, "status": "Success", "error": null }
```

On a problem:

```json
{ "data": null, "status": "Error", "error": "What went wrong" }
```

### Endpoints built so far

| Method | Endpoint | Needs login? | What it does |
|--------|----------|--------------|--------------|
| POST | `/auth/signup` | No | Creates a user with a contact and an address, returns a token |
| POST | `/auth/login` | No | Returns the user and a token (valid for 15 minutes) |
| GET | `/users/me` | Yes | Returns your own profile |

Protected routes need this header:

```
Authorization: Bearer <your token>
```

### Example: signup body

```json
{
  "first_name": "Andy",
  "last_name": "Okafor",
  "date_of_birth": "2000-05-20",
  "username": "andyok",
  "gender": "male",
  "marital_status": "single",
  "password": "Passw0rd123",
  "contacts": [
    {
      "phone_number": "08031234567",
      "email": "andy@example.com",
      "address": {
        "street": "12 Allen Avenue",
        "city": "Ikeja",
        "state": "Lagos",
        "zip_code": "100271",
        "country": "Nigeria"
      }
    }
  ]
}
```

### Example: login body

```json
{ "email": "andy@example.com", "password": "Passw0rd123" }
```

### Status codes used

| Code | Meaning |
|------|---------|
| 200 / 201 | Worked / created |
| 400 | Bad data sent |
| 401 | Not logged in, wrong login details, or expired token |
| 403 | Logged in but not allowed (admin only) |
| 404 | Not found |
| 500 | Server problem |

## Coming next

- [ ] Roles (admin / user), pagination, list all users
- [ ] Update and delete users
- [ ] Contacts routes
- [ ] Todos: create, list my todos, update, delete
- [ ] Admin todo list with filters (status, priority, dates, search)