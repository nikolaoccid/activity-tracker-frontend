# Activity Tracker (web client)

Attendance and activity tracking for programmes run by non-profits: which child is enrolled in which school year, which
club activities they attend, what those activities cost, and statistics per year. Built for a Croatian NGO, in
production since 2023. This repository is the single-page client; the REST API is `activity-tracker-backend`.

## Live demo

https://demo.occidentale.eu: click **DEMO** on the login page. The data is fictional and the database is restored from a
seed every 45 minutes, so edits do not last.

## Screenshots

| Dashboard | Users | User profile |
|---|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Users](docs/screenshots/users.png) | ![User profile](docs/screenshots/user-profile.png) |

| Associates | Statistics | On a phone |
|---|---|---|
| ![Associates](docs/screenshots/associates.png) | ![Statistics](docs/screenshots/statistics.png) | ![Mobile dashboard](docs/screenshots/mobile-dashboard.png) |

## Features

- School years: pick, create and delete academic years; everything else is scoped to the selected year.
- Users (children and guardians): list with search and paging, profile, enrol in a school year, enrol in activities,
  record purchase requests per activity.
- Associates (clubs) with categories and their activities, free or paid, active or inactive.
- Dashboard with totals, estimated and real project cost, and per-category tables and charts (Recharts).
- Croatian and English (i18next), switchable at runtime; a build can hide the switch.
- Keyboard-reachable navigation and forms, labelled controls, error messages announced to screen readers.
- Optional one-click demo login for public demos.

## Architecture

```mermaid
flowchart LR
  subgraph Browser
    app[app: providers, routes] --> features
    subgraph features[features: one folder per domain]
      auth & school-year & shell & dashboard & category & activity & project-associate & project-user & settings & landing
    end
    features --> shared[shared: api, ui, i18n, utils]
  end
  shared -->|"/api (axios, typed errors, retry, 401)"| nginx
  nginx -->|proxy| backend[(activity-tracker-backend)]
```

- `src/app`: providers, the route table (`routes.tsx`, the public URL contract) and lazy screen chunks.
- `src/features/<domain>/{screens,components,hooks,api,model}` with an `index.ts` as the only way in. Features use each
  other only through that index; the dependency graph has no cycles. Both rules are checked by ESLint
  (`eslint-plugin-boundaries`) and by `src/architecture.test.ts`.
- `src/shared/api`: the one place that talks HTTP. It wraps the generated client (`codegen/`) and adds the bearer token,
  a 15 s timeout per request, retry with backoff for idempotent GETs, a single sign-out on 401 and a typed `ApiError`.
- Server state is TanStack Query: each feature's `api/` file has a key factory; mutations invalidate by prefix.
- Screens show loading, data or an error state with retry (`ErrorState`); error boundaries sit at route level and at the root.
- The session is stored under a schema version (`shared/api/session.ts`).

## Stack

React 18, TypeScript (strict), Vite, React Router 6, TanStack Query 4, Formik + Yup, Emotion, i18next, Recharts,
axios. Tests: Vitest, Testing Library, Playwright (smoke only).

## Run it locally

```bash
npm ci
cp .env.example .env      # VITE_API_URL points at the backend, http://localhost:3000 by default
npm run dev               # http://localhost:5173
```

The backend has its own one-command setup (embedded Postgres + seed); see its README.

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Type check, then production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint, including the architecture boundaries |
| `npm test` | Unit and component tests (Vitest) |
| `npm run size` | Fails if `dist/` is over `bundle-budget.json` (run after `build`) |
| `npm run api:generate` | Regenerates `src/shared/api/codegen` from the backend OpenAPI document |
| `npm run e2e` | Builds, serves with an `/api` proxy and drives the real UI against a running backend |
| `npm run check` | typecheck, lint, test, build and size in one go |

### Regenerating the API client

`npm run api:generate` reads `../activity-tracker-backend/docs/openapi.json` when the backend sits next to this repository
(otherwise `docs/openapi.json`, or a path you pass), copies it to `docs/openapi.json` and runs `openapi-generator-cli`
(`typescript-axios`; needs Java). Never edit `src/shared/api/codegen` by hand.

## Tests

- `npm test`: pure logic (dates, school years, user status), the API layer (timeout, retry, 401, error mapping, session
  storage), form fields, error states, tables, navigation, login and the route guard, the route table, locale files
  (same keys in `hr` and `en`, every `t('...')` key exists) and the architecture rules.
- `npm run e2e` (needs a backend; see the file header): logs in through the UI, visits every main screen on a desktop and
  a phone viewport, enrols a user on an activity, checks statistics, runs axe-core and fails on console errors or
  failed requests.

## Configuration

Build-time variables, read once in `src/shared/config.ts`.

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3001` | Base URL of the backend. The Docker image sets `/api`, which nginx proxies. |
| `VITE_I18N_DEFAULT_LOCALE` | `en` | Language on first load: `en` or `hr` |
| `VITE_HIDE_LANGUAGE_PICKER` | `false` | `true` hides the EN/HR switch |
| `VITE_DEMO_MODE` | empty | `true` shows the DEMO button on the login page |
| `VITE_DEMO_EMAIL`, `VITE_DEMO_PASSWORD` | empty | Public credentials the DEMO button signs in with |

## Docker

```bash
docker build -t activity-tracker-web \
  --build-arg VITE_API_URL=/api --build-arg VITE_I18N_DEFAULT_LOCALE=hr .
docker run -p 8080:80 activity-tracker-web      # nginx serves the app and proxies /api/ to http://backend:3000
```

The build arguments are the variables above. `nginx.conf` resolves `backend` per request, so the container starts even
while the API is down.

## License

MIT, see [LICENSE](LICENSE).
