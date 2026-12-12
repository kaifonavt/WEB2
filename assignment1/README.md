# ASSIGNMENT 1
# SplitBill

SplitBill is a shared expense-splitting service for groups of friends, trips, and roommates. Users can record shared bills in a common pool, and the backend automatically calculates who owes whom and minimizes the number of transfers required to settle all debts.

In Assignment 1, the project implements a basic HTTP server using Node.js built-in modules (`http`, `fs`, `path`) without Express to serve static HTML pages and shared CSS styling.

## Team Members (Group IT-2511)

- **Mukhametzhanov Batyrkhan** (`github.com/bl1rk`) — HTML views (`index.html`, `about.html`, `contact.html`), shared `style.css` styling, and `README.md` documentation.
- **Mikhayevich Artur** (`github.com/kaifonavt`) — Node.js HTTP server setup, routing logic, file serving with `fs`, and the `404.html` error page.

## Project Structure

```text
assignment1/
├── public/
│   └── style.css
├── views/
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── server.js
├── package.json
└── README.md
``` 
## Routes

- `GET /` — Home page (project name, description, team, and planned features) — `200 OK`
- `GET /about` — Information about the project and team member roles — `200 OK`
- `GET /contact` — Team contact details and GitHub links — `200 OK`
- `GET /public/style.css` — Shared CSS stylesheet — `200 OK`
- `*` (any unknown route) — Custom 404 Not Found page — `404 Not Found`


### HOW TO RUN :

```

node server.js

```

