# AlgoForge UI (DSA Platform MVP)

UI-first MVP inspired by interactive DSA learning platforms. This repo is scaffolded to run with Next.js, Tailwind, and Prisma using static data only.

## Local setup

1. Install dependencies:
   - `npm install`
2. Start the dev server:
   - `npm run dev`
3. Optional Turbopack run:
   - `npm run dev:turbo`

## Notes

- Data lives in `src/lib/data.ts` and can be swapped for a CMS or database later.
- Prisma is included for future modeling but is not used in the UI yet.

## Runner (Docker)

The problem runner uses Docker to execute Python, Java, and C++ in isolated containers.

1. Copy `.env.example` to `.env` and keep `RUNNER_MODE=docker`.
2. Ensure Docker Desktop is running.
3. Images will be pulled on first run:
   - `python:3.11-alpine`
   - `eclipse-temurin:17-jdk`
   - `gcc:13`

You can override images and limits in `.env`.

## Runner Security + Scale

The execute API now includes:

1. Token-bucket rate limiting per client fingerprint.
2. Request/body size validation for code and test payloads.
3. Bounded execution concurrency queue.
4. Deterministic response cache for repeated runs.
5. Operational headers surfaced back to the client:
   - `x-runner-cache`
   - `x-ratelimit-limit`
   - `x-ratelimit-remaining`
   - `x-ratelimit-reset`
   - `x-runner-queue-ms`

### New environment variables

- `RUNNER_MAX_JSON_BYTES`
- `RUNNER_MAX_CODE_BYTES`
- `RUNNER_MAX_TESTS`
- `RUNNER_MAX_INPUT_BYTES`
- `RUNNER_MAX_EXPECTED_BYTES`
- `RUNNER_RATE_LIMIT_CAPACITY`
- `RUNNER_RATE_LIMIT_WINDOW_MS`
- `RUNNER_RATE_LIMIT_ENTRIES`
- `RUNNER_MAX_CONCURRENT`
- `RUNNER_CACHE_TTL_MS`
- `RUNNER_CACHE_MAX_ENTRIES`
- `CATALOG_SYNC_TTL_MS`
- `CATALOG_MAX_ITEMS`
- `CATALOG_CODEFORCES_MAX_ITEMS`
- `AI_MAX_TEXT_BYTES`
- `AI_MAX_CODE_BYTES`
- `AI_CACHE_TTL_MS`
- `AI_CACHE_MAX_ENTRIES`
- `NEXT_PUBLIC_DEFAULT_ROLE`

## Problem Catalog + Lesson APIs

This repo now includes milestone scaffolding for Scrimba-style DSA workflows:

1. Unified problem catalog with adapters:
   - Internal embedded problems
   - Codeforces API sync (official API)
   - LeetCode/GFG/CodeChef deep-link metadata entries
2. Execution API supports `mode: run | submit` and optional `problemId`, `lessonId`, `checkpointId`.
3. Lesson APIs:
   - `GET/POST /api/lessons`
   - `GET/PUT /api/lessons/:id`
   - `GET/PUT /api/lessons/:id/checkpoints`
4. AI safety-scaffold endpoints:
   - `POST /api/ai/hints`
   - `POST /api/ai/tests`

## Teacher Mode Simulation

- Authentication is intentionally not implemented yet.
- Teacher UX is accessible through role simulation:
  - Visit `/studio?role=teacher`
  - Set default role with `NEXT_PUBLIC_DEFAULT_ROLE`

## Caching Strategy

- Static app assets use long-lived browser/CDN caching.
- Public media/font files use short browser cache with stale revalidation.
- API routes are `no-store` cached.
- Dynamic learning routes are generated from static params with revalidation.

See `/Users/harshfougat/Documents/New project/docs/architecture.md` for the end-to-end flow.

## Stability note

- `npm run dev` disables Turbopack by default (`NEXT_DISABLE_TURBOPACK=1`) because Turbopack panics were observed on the runner pages.
- Use `npm run dev:turbo` only when you explicitly want to test Turbopack behavior.
