# Employee Directory

A full-stack employee directory for Apollonia Dental Practice. Manage employee records, validate names and departments, and filter the directory by department.

Repository: [mehtachandrashekhar/employee-directory](https://github.com/mehtachandrashekhar/employee-directory)

## Features

- Create, view, update, and delete employee records.
- Filter employees by department.
- Validate and trim employee names; names are limited to 80 characters.
- Restrict departments to General Dentistry, Pediatric Dentistry, Restorative Dentistry, Surgery, and Orthodontics.
- MongoDB persistence with Mongoose schema validation and timestamps.
- Docker Compose deployment and a GitHub Actions workflow for publishing Docker images.

## Stack

- Frontend: React 19, Vite, and Axios
- Backend: Node.js 24, Express 5, and Mongoose 9
- Database: MongoDB
- Web server: Nginx

## Local development

Install Node.js 24, npm, and MongoDB. Start MongoDB before starting the backend.

### Backend

```bash
cd backend
npm ci
```

Create `backend/.env`:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/employee
PORT=5000
MONGO_SERVER_SELECTION_TIMEOUT_MS=10000
```

`MONGO_SERVER_SELECTION_TIMEOUT_MS` is optional and defaults to 10 seconds.

```bash
npm start
```

The API listens on `http://localhost:5000`.

### Frontend

In another terminal:

```bash
cd frontend
npm ci
npm start
```

Open `http://localhost:5173`. Vite proxies `/api` requests to the local backend. To use a different API base URL, set `VITE_API_URL` in the frontend environment.

## Docker Compose

From the repository root:

```bash
docker compose up --build
```

Open `http://localhost:3000`. Nginx serves the production frontend and forwards `/api` requests to the backend. Compose starts MongoDB and configures the backend connection.

## Checks

Run backend syntax checks and tests:

```bash
cd backend
npm run check
npm test
```

Run the frontend production build:

```bash
cd frontend
npm run build
```

Run `npm audit` from either app directory to audit its dependencies.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Backend health check |
| GET | `/api/employees` | List employees, sorted by surname and name |
| POST | `/api/employees` | Create an employee |
| PUT | `/api/employees/:id` | Update an employee |
| DELETE | `/api/employees/:id` | Delete an employee |

Employee writes require `name`, `surname`, and a supported `department`. Invalid fields and malformed employee IDs return a client error.

## CI and image publishing

The workflow in `.github/workflows/docker-publish.yml` runs dependency installation, audits, the frontend build, backend checks and tests, then publishes separate images when code is pushed to the `deploy` branch. Configure the `DOCKER_USERNAME` and `DOCKER_PASSWORD` GitHub Actions secrets to enable publishing.

## DevOps roadmap

The following improvements are planned and are not yet implemented:

1. Run CI for pull requests and pushes to `main`; publish images only from `deploy`.
2. Tag images with the commit SHA and deploy immutable tags instead of relying on `latest`.
3. Scan container images with Trivy or Docker Scout and fail builds at an agreed severity threshold.
4. Add container health checks and make services wait for healthy dependencies.
5. Deploy automatically to staging, verify the release, then require approval for production.
6. Store deployment credentials in GitHub Actions environments and secrets.
7. Provision the deployment environment with infrastructure as code and document teardown.
8. Add centralized logs, service metrics, and an uptime check.
