# SWGUC Connect

A reporting and data-flow prototype for the South West Ghana Union Conference
(Seventh-day Adventist Church). Built as the individual project examination
for **CSCD602: Advanced Software Engineering**, University of Ghana.

**Author:** Obed Kofi Pabie (22424216)

## What this is

SWGUC Connect lets a church secretary enter a report once (Sabbath
attendance, baptisms, dynamic information requests such as an infrastructure
survey), have it validated, and have it flow automatically up the church
hierarchy — Church → District (pastor) → Conference → Union — without
anyone re-typing it. It covers four role-based experiences in one app:
Church Secretary, Pastor, Conference Administrator, and Union Administrator.

See `Project_Documentation.pdf` (in the submission package, not this repo)
for the full software engineering documentation: requirements, effort
estimation, design, testing, technical debt and maintenance plan.

## Tech stack

- React 18 + Vite
- Plain CSS (custom design tokens, no framework) for a distinctive UI
- `lucide-react` for icons
- `localStorage` for client-side persistence (see Technical Debt Plan, item
  TD-01, for why this stands in for a real backend/database)
- Vitest for unit tests

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
```

## Running tests

```bash
npm test
```

## Building for production

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally to sanity-check it
```

## Deploying

This project is a static single-page app after `npm run build`, so it
deploys to any static host. Two easy options:

### Option A — Vercel (recommended, matches `vercel.json` already included)

```bash
npm install -g vercel   # if you don't have it
vercel login
vercel --prod
```

Follow the prompts (accept the defaults — Vercel auto-detects Vite). Vercel
will give you a live URL; put that in `Deployment_and_Source_Links.txt`.

### Option B — Netlify

```bash
npm run build
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## Demo accounts

| Username      | Password    | Role                                    |
| ------------- | ----------- | ---------------------------------------- |
| `demo`        | `demo123`   | All roles (use this one for grading/demo — lets you switch between Secretary, Pastor, Conference and Union) |
| `secretary1`  | `password123` | Church secretary, Cape Coast Central |
| `pastor1`     | `password123` | Pastor, Cape Coast Central district |
| `conference1` | `password123` | Mid-South Ghana Conference administrator |
| `union1`      | `password123` | Union administrator |

New accounts created in-app (Conference → Users, Union → Administrators) are
also real, working logins — the temporary password is shown once at
creation time.

## Data source

The six-conference / district / church roster used in the Conference and
Union views is derived from the real SWGUC "Churches and Companies" roster
supplied for this project (1,570 entities across 6 conferences).
