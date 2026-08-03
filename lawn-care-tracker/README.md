# Lawn Tracker

A self-hosted web app for tracking lawn care activity, with an adaptive monthly
care calendar and AI-powered photo diagnosis.

## Features

- **Activity log** — record mowing, fertilizing (with N-P-K), watering, weed
  and pest control, aeration, overseeding, and soil tests.
- **Monthly calendar** — a season-long, grass-type-aware task list that
  automatically adapts to what you've logged. For example, if you just
  fertilized, the calendar marks the next fertilizer window as "not due yet"
  and tells you when it will be, and a recent nitrogen application adds a
  "mow more often for the next couple of weeks" reminder.
- **Photo diagnosis** — upload a photo of a problem spot and get an AI
  diagnosis (disease, pests, nutrient issues, drought stress, etc.) along with
  treatment recommendations. Unresolved diagnoses automatically show up as
  follow-up tasks on the calendar until you log a matching treatment.
- **Settings** — set your grass type (cool-season / warm-season), species,
  region, and lawn size to shape the baseline calendar.

All data (activity log, photos, profile) is stored locally in a SQLite
database and an `uploads` folder — nothing leaves your machine except the
optional calls to Anthropic's API for AI features.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional, for AI features — see below
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The rule-based calendar and activity log work immediately, no API key
required.

## Enabling AI features

The adaptive monthly insights and photo diagnosis features call the
[Anthropic API](https://console.anthropic.com/). To enable them:

1. Get an API key from the Anthropic Console.
2. Copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY`.
3. Restart the dev server.

Without a key, everything else in the app still works — you'll just see a
note that AI features are disabled, and the "Diagnose with AI" button will
explain the same.

## Tech stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- SQLite via `better-sqlite3` (single-file local database in `data/lawn.db`)
- `@anthropic-ai/sdk` for calendar insights and image-based diagnosis
- Uploaded photos are stored in `public/uploads/`

## Data & privacy

- `data/lawn.db` and `public/uploads/` are gitignored — your logs and photos
  stay local and are never committed.
- Nothing is sent anywhere unless you configure `ANTHROPIC_API_KEY`, in which
  case photo bytes and recent activity summaries are sent to Anthropic's API
  only when you click "Diagnose with AI" or request monthly insights.
