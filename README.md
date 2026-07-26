# Backend API

This backend powers the cricket scores mobile application with a lightweight Express + TypeScript API. It serves match summaries, match details, and commentary data used by the frontend.

## What this service does

- Exposes REST endpoints for cricket match data
- Serves match listings by status such as live, upcoming, and completed
- Returns full match details and commentary for a selected match
- Uses a simple in-project data layer and service-based architecture

## Tech stack

- Node.js and Express
- TypeScript
- Vitest for testing
- ESLint and Prettier for code quality
- CORS, Helmet, Morgan, and dotenv-based configuration

## Project structure

- src/main.ts - application entry point
- src/server.ts - Express server setup and middleware
- src/routes/ - route handlers for the API
- src/services/ - business logic layer
- src/repos/ - data access layer
- src/models/ - domain models
- src/common/ - shared constants, utilities, and request helpers
- tests/ - backend tests

## Prerequisites

- Node.js 16 or newer
- npm

## Installation

From the backend directory, install dependencies:

```bash
npm install
```

## Running the backend

### Development mode

```bash
npm run dev
```

This starts the server with watch mode and browser-sync support for local development.

### Production mode

```bash
npm run build
npm start
```

## Available scripts

- npm run dev - start development server with live reload support
- npm run build - build the production version
- npm start - run the built production server
- npm test - run the test suite with Vitest
- npm run lint - run ESLint
- npm run type-check - run TypeScript type checking
- npm run format - format the project with Prettier

## API endpoints

The backend currently provides the following frontend-facing routes:

- GET /api/matches
- GET /api/matches/:id
- GET /api/matches/:id/commentary

You can also pass a status query to the matches list endpoint:

```bash
GET /api/matches?status=live
```

## Environment

The backend uses environment variables via dotenv configuration files in the config folder. Make sure the relevant environment files are present before running the server.

## Testing

Run tests with:

```bash
npm test
```

## Request flow diagram

```mermaid
flowchart TD
    A[Client request] --> B[server.ts]
    B --> C[Express middleware]
    C --> D[app.use(Paths._, BaseRouter)]
    D --> E[apiRouter]
    E --> F[MatchRoutes]
    F --> G[MatchService]
    G --> H[data/matches.ts]
    G --> I[data/commentary.ts]
    H --> J[sendSuccess(res, data)]
    I --> J
    J --> K[JSON response to frontend]
```

### How the flow works

1. The request enters [backend/src/server.ts](backend/src/server.ts), where Express applies middleware such as CORS, JSON parsing, and routing.
2. The app mounts the main router at [backend/src/routes/apiRouter.ts](backend/src/routes/apiRouter.ts).
3. The router forwards the request to the appropriate handler in [backend/src/routes/MatchRoutes.ts](backend/src/routes/MatchRoutes.ts).
4. The route handler calls the service in [backend/src/services/MatchService.ts](backend/src/services/MatchService.ts).
5. The service reads the in-memory data from [backend/src/data/matches.ts](backend/src/data/matches.ts) and [backend/src/data/commentary.ts](backend/src/data/commentary.ts).
6. The response is wrapped by [backend/src/common/utils/api-response.ts](backend/src/common/utils/api-response.ts) as:

```json
{
  "success": true,
  "data": { ... }
}
```

### Exact data returned

- GET /api/matches returns an array of match summaries, where each item includes:
  - id
  - title
  - venue
  - status
  - format
  - startTime
  - team1 / team2
  - statusText

- GET /api/matches/:id returns a full match detail object, including the same summary fields plus:
  - result
  - scorecard
  - batting and bowling details for each innings

- GET /api/matches/:id/commentary returns an array of commentary entries, where each entry includes:
  - id
  - over
  - text
  - runs
  - isWicket
  - timestamp

## Notes

- The app is designed to be lightweight and easy to extend.
- The current data layer is intentionally simple and suitable for local development and demo usage.

