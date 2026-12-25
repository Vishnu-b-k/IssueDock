# IssueDock

IssueDock is a full-stack issue tracking application built with **MongoDB, Express, React, and Node.js (MERN)**. It gives a small team a focused workspace to create, prioritize, update, search, and resolve issues, with a dashboard derived from the live issue collection.

## Problem

Small projects need a clear way to record bugs and work items, see their current status, and keep important tasks visible. IssueDock provides a simple CRUD workflow and a status overview without requiring account setup or a hosted service.

## Features

- Dashboard totals for all issues, open, in progress, resolved, and critical issues.
- Create, view, edit, and delete issues.
- Search issue titles and descriptions; filter by status, priority, and category.
- Status, priority, and category badges; newest-first issue ordering.
- Client-side form checks and server-side field validation.
- Loading, empty, success, API error, and network failure feedback.
- Responsive desktop and mobile layouts.

## Technology

| Area | Technology |
| --- | --- |
| Database | MongoDB with Mongoose |
| API | Node.js and Express |
| UI | React 19 and Vite |
| HTTP client | Axios |
| Icons and styling | Lucide React and CSS |
| Automated tests | Node.js built-in test runner (server validation tests) |

## Architecture

The server separates issue schema, validation, service operations, controllers, and routes. Express mounts the issue API under `/api/v1/issues`; the service performs Mongoose queries and the global error handler maps malformed JSON and Mongoose errors to HTTP responses.

The client uses a reusable Axios module for API calls. `App.jsx` owns the loaded issue collection and mutation feedback, while dashboard, issue list, form modal, table, and layout components handle presentation. Dashboard statistics and issue filters are calculated from the API-loaded collection.

```text
IssueDock/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/issues/       # Issue table and create/edit modal
│   │   ├── components/layout/       # Sidebar and workspace navigation
│   │   ├── features/dashboard/      # Dashboard statistics and recent issues
│   │   ├── features/issues/         # Searchable and filterable issue page
│   │   ├── lib/issuesApi.js         # Axios API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── .env                        # Local only; ignored by Git
├── server/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── middleware/errorHandler.js
│   │   ├── modules/issues/          # Model, validation, service, controller, routes
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/issue.validation.test.js
│   ├── package.json
│   └── .env                        # Local only; ignored by Git
├── docs/screenshots/               # Capture images here before submission
└── README.md
```

## Prerequisites

- Node.js and npm (use a Node.js release supported by the installed Vite version).
- A MongoDB instance, local or hosted, and its URI.
- Git, if cloning the project.

## Setup

Clone the repository, then install dependencies in each application folder:

```sh
git clone <repository-url>
cd IssueDock
cd server
npm install
cd ../client
npm install
```

The repository intentionally does not include local environment files. Create `server/.env` with values for your own machine:

```dotenv
MONGODB_URI=<your-mongodb-connection-string>
PORT=5000
CLIENT_URL=http://localhost:5173
```

Create `client/.env`:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

`VITE_` values are included in the browser bundle, so use this only for public client configuration such as the API base URL. Never put MongoDB credentials or other secrets in the client environment.

## Run locally

Start MongoDB and the backend in one terminal:

```sh
cd server
npm run dev
```

Start the Vite frontend in a second terminal:

```sh
cd client
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The backend health endpoint is `GET http://localhost:5000/api/v1/health`.

## API

Base URL: `http://localhost:5000/api/v1`

| Method | Path | Purpose | Success |
| --- | --- | --- | --- |
| `GET` | `/issues` | List issues; accepts `status`, `priority`, `category`, and `search` query parameters | 200 |
| `POST` | `/issues` | Create an issue | 201 |
| `GET` | `/issues/:id` | Retrieve one issue | 200 |
| `PATCH` | `/issues/:id` | Update supplied issue fields | 200 |
| `DELETE` | `/issues/:id` | Delete an issue | 200 |
| `GET` | `/health` | Check API availability | 200 |

Issue fields:

| Field | Rules / values |
| --- | --- |
| `title` | Required string, trimmed, 3–120 characters |
| `description` | Required string, trimmed, maximum 2000 characters |
| `status` | `Open`, `In Progress`, `Resolved`, `Closed`; defaults to `Open` |
| `priority` | `Low`, `Medium`, `High`, `Critical`; defaults to `Medium` |
| `category` | `Bug`, `Feature`, `Task`; defaults to `Bug` |

Example create request:

```json
{
  "title": "Fix mobile navigation",
  "description": "The issue list navigation is hard to use on a narrow screen.",
  "status": "Open",
  "priority": "High",
  "category": "Bug"
}
```

List responses contain the count and array:

```json
{
  "success": true,
  "message": "Issues retrieved successfully",
  "count": 0,
  "data": []
}
```

Individual success responses use `success`, `message`, and `data`. Invalid input returns HTTP 400 with field errors; malformed IDs return 400; missing records return 404. Unexpected errors return a generic HTTP 500 response. Search is case-insensitive across title and description, with the server escaping the query before using a regular expression.

## Validation and error handling

The client validates required title and description fields and their length limits before submitting. The API independently validates the request, rejects unknown fields and invalid enum values, and enables Mongoose validators on updates. Mongoose validation errors and cast errors are handled centrally; malformed JSON returns HTTP 400. MongoDB connectivity is required for API operations.

## Checks and developer verification

Run the server validation tests:

```sh
cd server
npm test
```

Run client lint and production build:

```sh
cd client
npm run lint
npm run build
```

The server suite covers input validation and does not connect to MongoDB. There is no automated database integration suite.

### Code0 development activities

#### Activity 1 — Backend implementation

- **Code0 helped with:** issue input validation, service operations, controller responses, routes, error handling, and automated validation tests. The existing Mongoose model was inspected and retained.
- **Why it was used:** to implement the CRUD API within the existing Express and Mongoose structure.
- **Independent verification:** the six Node validation tests passed. The developer reports manually verifying create, read, update, and delete against MongoDB using HTTP requests.
- **Outcome:** the API and validation test suite were implemented. The MongoDB workflow verification was developer-performed and is not an automated test result from this repository.

#### Activity 2 — Frontend implementation

- **Code0 helped with:** the React dashboard, Axios integration, issue list and filters, create/edit form, delete flow, and responsive UI.
- **Why it was used:** to build the assessment UI on top of the existing API while keeping API calls separate from presentation.
- **Independent verification:** client production build and ESLint passed. The developer reports manually testing issue creation, editing, status changes, deletion, and dashboard behavior in the browser.
- **Outcome:** the client workflows were implemented. Browser workflow checks are developer-performed, not automated browser tests in this repository.

#### Activity 3 — Final quality audit

- **Code0 helped with:** reviewing API response consistency, validation, error handling, ID checks, search, UI state and errors, environment handling, imports, dependencies, styles, and ignore rules; preparing this documentation; and adding the list response count.
- **Why it was used:** to catch submission-facing gaps and record setup and verification accurately.
- **Independent verification:** `npm test` passed all six tests; client ESLint passed; the Vite production build passed; `git check-ignore` confirmed both local environment file paths are ignored without opening them; and `git diff --check` reported no whitespace errors. No automated MongoDB integration test was run.
- **Outcome:** the audit found that the list response omitted its documented `count`; `count: issues.length` was added without removing existing fields. Other findings and remaining limitations are listed below.

## Screenshots

These screenshots were captured from the running IssueDock application:

### Dashboard

![IssueDock dashboard with a live issue](docs/screenshots/updated-dashboard.png)

### Issues management

![Issue management table with the delete confirmation visible](docs/screenshots/delete-issue.png)

### Create or edit issue

![Create issue form](docs/screenshots/issue-form.png)

Additional captures showing the dashboard in other issue states are available in [`docs/screenshots/`](docs/screenshots/). These are genuine application screenshots, not mockups.

## Known limitations

- There is no authentication or authorization; anyone able to reach the API can use its issue endpoints.
- MongoDB integration is not covered by the automated test suite.
- Each developer must configure their own local environment files and MongoDB access.
- No production deployment or hosted demo is provided.
- The client loads the issue collection and filters it locally; pagination is not implemented.
- The assessment UI includes a simple visual profile area, not user accounts.

## Future improvements

- Add authentication and authorization if the product needs multiple protected workspaces.
- Add database-backed integration tests and API-level tests.
- Add pagination for larger issue collections.
- Add deployment configuration and operational monitoring when a hosting target is selected.
- Capture and include real screenshots after running the application locally.
