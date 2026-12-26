# SplitBill — API and PostgreSQL Integration (Assignment 3)

**SplitBill** is a shared expense tracker for friend groups, trips, and roommates. This version extends Assignment 2 with PostgreSQL storage, a JSON CRUD API, and an external exchange-rate API.

- **Course:** Web Development (WEB2)
- **Group:** IT-2511
- **Repository:** [github.com/kaifonavt/WEB2](https://github.com/kaifonavt/WEB2)

## Setup & Run

1. Navigate to the project folder and install dependencies:
   ```bash
   cd assignment3
   npm install
   ```
2. Create a PostgreSQL database named `splitbill`:
   ```sql
   CREATE DATABASE splitbill;
   ```
3. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   ```env
   PORT=3000
   DATABASE_URL=postgresql://USERNAME:PASSWORD@localhost:5432/splitbill
   EXTERNAL_API_URL=https://open.er-api.com/v6/latest/USD
   ```
4. Start the server (tables from `db/schema.sql` are created automatically on startup):
   ```bash
   node app.js
   ```
5. Optionally insert a group before testing `POST /api/expenses`:
   ```sql
   INSERT INTO groups (name, currency) VALUES ('Almaty Trip', 'KZT');
   ```

## Database Schema

Two related tables defined in `db/schema.sql`:

- **`groups`**: `id` (SERIAL PK), `name` (VARCHAR(100) NOT NULL), `currency` (VARCHAR(10) NOT NULL DEFAULT `'KZT'`), `created_at` (TIMESTAMP)
- **`expenses`**: `id` (SERIAL PK), `title` (VARCHAR(150) NOT NULL), `amount` (NUMERIC(10, 2) NOT NULL CHECK `amount > 0`), `paid_by` (VARCHAR(100) NOT NULL), `group_id` (INTEGER NOT NULL FK → `groups(id)` ON DELETE CASCADE), `created_at` (TIMESTAMP)

![ER Diagram](docs/er-diagram.png)

## API Routes

| Method | Route | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/expenses` | All expenses sorted by `id`, joined with `group_name` | `200`, `500` |
| `GET` | `/api/expenses/:id` | Single expense by `id` | `200`, `400`, `404`, `500` |
| `POST` | `/api/expenses` | Create an expense (`title`, `amount`, `paid_by`, `group_id`) | `201`, `400`, `500` |
| `PUT` | `/api/expenses/:id` | Update an expense (`title`, `amount`, `paid_by`, `group_id`) | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/expenses/:id` | Delete an expense | `200`, `400`, `404`, `500` |
| `GET` | `/api/groups` | All groups sorted by `id` | `200`, `500` |
| `GET` | `/api/info` | Project info (`name`, `description`, `group`, `team`, `version`) | `200` |
| `GET` | `/api/external` | Exchange rates from external API | `200`, `502` |
| `*` | `/api/*` | Unknown API route | `404` JSON |

Existing Assignment 2 routes (`/`, `/about`, `/contact`, `POST /contact`, `/search?q=...`, `/item/:id`, HTML `404`) are preserved.

## External API

`GET /api/external` fetches USD exchange rates from [open.er-api.com](https://open.er-api.com/v6/latest/USD) using built-in `fetch()` (5s timeout) and returns `base`, `updatedAt`, and `rates` (`KZT`, `EUR`, `GBP`). If the external API fails or returns unexpected data, it responds with `502` and `{ "error": "..." }`.

## Team Member Contributions

- **Mukhametzhanov Batyrkhan** ([github.com/bl1rk](https://github.com/bl1rk) · `250805@astanait.edu.kz`): PostgreSQL integration (`db/index.js`, `db/schema.sql`), `.env.example`, SplitBill REST API controllers/routes (`apiController.js`, `expenseController.js`, `groupController.js`, `apiRoutes.js`), and Assignment 2 views/styling/logger.
- **Mikhayevich Artur** ([github.com/kaifonavt](https://github.com/kaifonavt) · `254570@astanait.edu.kz`): Express setup and Assignment 2 routing (`app.js`, `pageRoutes.js`), error handling and input validation fixes, `.gitignore` cleanup, and `README.md` documentation.

## Use of AI Tools

AI assistance (Antigravity) was used to review the code for validation/error-handling issues, set up the local PostgreSQL container for testing, and draft this `README.md`. All project logic and final checks were reviewed by the team.
