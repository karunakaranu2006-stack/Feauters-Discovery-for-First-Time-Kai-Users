# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── kai-app/            # Kai Smart Feature Discovery (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Application: Kai Smart Feature Discovery

### Features
- **Login Page** — Split-panel design with hero image, demo credentials autofill (demo_user / password123)
- **Dashboard** — Personalized feature suggestions, voice search, inactivity tips, "Did you know?" section
- **Feature Explorer** — Grid of all features with category filter tabs
- **Suggestion Panel** — Sample prompts and starter templates with copy functionality
- **Rewards Page** — Daily login streak, progress bar to 10-day milestone, confetti celebration
- **Profile Page** — User stats, avatar, recent activity log
- **Accessibility Toolbar** — Floating right-side panel: text size, high contrast, grayscale, readable font, voice toggle
- **Voice Features** — TTS (SpeechSynthesis) and voice command input (SpeechRecognition)
- **Dark Mode** — Full dark/light mode toggle
- **Multi-language** — English / Spanish / French UI label switching

### Demo Credentials
- Username: `demo_user`
- Password: `password123`

### DB Tables
- `users` — id, username, password, login_streak, last_login_date, reward_points, is_first_login
- `features` — id, name, description, icon, category, usage_count
- `user_activity` — id, user_id, action, timestamp
- `sessions` — id, user_id, token, expires_at (cookie-based auth)

### API Endpoints
- `POST /api/auth/login` — authenticates user, sets session cookie
- `POST /api/auth/logout` — clears session cookie
- `GET /api/auth/me` — returns current user info
- `GET /api/features/suggestions?context=` — contextual suggestions (firstTime, idle, or returning)
- `GET /api/features/all` — all feature cards
- `GET /api/features/templates` — starter prompt templates
- `GET /api/user/rewards` — streak and reward points
- `POST /api/user/login-streak` — updates streak on login
- `GET /api/user/profile` — user profile
- `POST /api/activity` — tracks user actions
- `GET /api/activity/recent` — recent activity list

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, cookie-parser, JSON parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers
- Depends on: `@workspace/db`, `@workspace/api-zod`

### `artifacts/kai-app` (`@workspace/kai-app`)

React + Vite frontend for the Kai Smart Feature Discovery app.

- Built with: React 19, Tailwind CSS v4, Framer Motion, Zustand, Lucide icons
- State: Zustand store (`src/store/use-app-store.ts`) for accessibility, language, auth
- Hooks: `use-speech.ts` (TTS), `use-voice-command.ts` (STT)
- Pages: Login, Dashboard, Features, Suggestions, Rewards, Profile

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI spec + Orval codegen config.

Run codegen: `pnpm --filter @workspace/api-spec run codegen`
