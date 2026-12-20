# SplitBill — Express Web Application (Assignment 2)

**SplitBill** is a shared expense tracker for friend groups, trips, and roommates. It pools group bills in one place and is designed to calculate the minimum number of transfers needed to settle balances.

This repository contains the Assignment 2 version of the project, migrated from the native Node.js `http` module to **Express.js** with an MVC-style structure (`routes/`, `controllers/`, `middleware/`).

- **Course:** Web Development (WEB2)
- **Group:** IT-2511
- **Repository:** [github.com/kaifonavt/WEB2](https://github.com/kaifonavt/WEB2)

## Project Structure

```text
assignment2/
├── controllers/
│   ├── contactController.js
│   └── pageController.js
├── data/
│   └── messages.json
├── middleware/
│   └── logger.js
├── public/
│   └── style.css
├── routes/
│   ├── contactRoutes.js
│   └── pageRoutes.js
├── views/
│   ├── 404.html
│   ├── about.html
│   ├── contact.html
│   └── index.html
├── app.js
├── package.json
└── README.md
```

## Routes

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Home page with project overview and quick search form |
| `GET` | `/about` | Information about SplitBill and team members |
| `GET` | `/contact` | Contact form (`name`, `email`, `message`) and team links |
| `POST` | `/contact` | Validates form fields (`400` if any field is missing) and saves messages to `data/messages.json` without overwriting previous entries |
| `GET` | `/search?q=<query>` | Displays the `q` query parameter (`400` if `q` is missing or empty) |
| `GET` | `/item/:id` | Displays the requested `id` route parameter |
| `*` | Unknown routes | Serves the custom `404.html` page with status `404` |

## Middleware

- `middleware/logger.js` — Custom middleware that logs the timestamp, HTTP method, and URL for every incoming request.
- `express.static()` — Serves static assets from `public/` (such as `/style.css`).
- `express.urlencoded({ extended: true })` — Parses URL-encoded form data from `POST /contact`.

## Run Instructions

1. Clone the repository and navigate to the project folder:
   ```bash
   git clone [https://github.com/kaifonavt/WEB2.git](https://github.com/kaifonavt/WEB2.git)
   cd WEB2/assignment2
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   *(Alternatively: `node app.js`)*
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Team Member Contributions

- **Mukhametzhanov Batyrkhan** ([github.com/bl1rk](https://github.com/bl1rk) · `250805@astanait.edu.kz`): HTML views (`views/`), shared CSS styling (`public/style.css`), custom logger middleware (`middleware/logger.js`), JSON message storage (`data/messages.json`), and `README.md` documentation.
- **Mikhayevich Artur** ([github.com/kaifonavt](https://github.com/kaifonavt) · `254570@astanait.edu.kz`): Express.js server configuration (`app.js`), MVC routing (`routes/`), route controllers (`controllers/`), server-side validation, and 404 handling.

