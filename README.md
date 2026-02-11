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

## Stability note

- `npm run dev` disables Turbopack by default (`NEXT_DISABLE_TURBOPACK=1`) because Turbopack panics were observed on the runner pages.
- Use `npm run dev:turbo` only when you explicitly want to test Turbopack behavior.
