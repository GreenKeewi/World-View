---
description: "Repository-wide guidance for AI coding agents working in the World View monorepo."
---

# AGENTS.md

## Overview

- This repository is the **World View** monorepo, managed with **npm workspaces** and **Turbo**.
- The primary product surface is `apps/web`, a **Next.js App Router** application.
- Shared packages live in `packages/db`, `packages/trpc`, and `packages/ui`.
- Prefer changes in `apps/web` and `packages/*` unless a task explicitly targets the root app.

## Project structure

- `apps/web` — main web app
- `packages/db` — database schema and client code
- `packages/trpc` — tRPC routers, schemas, and context
- `packages/ui` — shared UI components and utilities

## Environment

- Database configuration is **Neon only**.
- Use `NEON_DATABASE_URL` for local development and runtime database access.
- Do not introduce alternate database environment variable names unless the user explicitly requests that change.

## Working conventions

- Keep changes small, focused, and easy to verify.
- Preserve the existing TypeScript, React, and App Router patterns already used in the repo.
- Reuse shared code from `packages/*` before duplicating logic in the app.
- Avoid unrelated refactors while completing a scoped task.
- If a task touches API or data flow, check whether the correct home is `packages/trpc` or `packages/db` instead of placing logic directly in the UI.

## Verification requirements

- After **every code change**, run the relevant verification steps before finishing.
- At minimum, run:
  - `npm test`
  - `npm run build`
- If a change is TypeScript- or lint-sensitive, also run `npm run typecheck` and `npm run lint` when practical.
- Report any failing checks clearly, including whether the failure was pre-existing or introduced by the change.

## Notes for future tasks

- Prefer the monorepo root scripts when verifying work, because they exercise the workspace through Turbo.
- Treat `apps/web` as the default target for feature work unless the request says otherwise.
- When a task depends on the database, keep the Neon-only setup intact.
