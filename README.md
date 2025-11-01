
# Sports Centre — Active Booking Portal

A modern, responsive single-page application for managing bookings at a sports centre. The app includes pages and components for adult courses, children's activities, and a booking flow with authentication-ready UI.

This repository is built with React + TypeScript, Vite, Tailwind CSS, and a collection of Radix/shadcn-style UI components.

## Table of Contents

- Project status
- Features
- Tech stack
- Prerequisites
- Installation (Windows cmd examples + Bun / npm / pnpm)
- Available scripts (from package.json)
- Running locally
- Building & previewing production
- Environment variables
- Project structure
- Linting & formatting
- Deployment notes
- Contributing
- License
- Troubleshooting & FAQ

## Project status

- Type: Frontend SPA (no backend included)
- Status: Active / Ready for local development

## Features

- Responsive UI for desktop and mobile
- Pages for adult courses and children activities
- Reusable UI primitives (accordion, dialog, carousel, forms, toasts)
- Form validation with react-hook-form + zod
- Client-side routing with react-router-dom
- Query and caching with @tanstack/react-query

## Tech stack

- React + TypeScript
- Vite (dev server & build)
- Tailwind CSS
- Radix UI / shadcn-like component patterns
- Tooling: ESLint, TypeScript

## Prerequisites

- Node.js 18+ (recommended)
- A package manager: npm, pnpm or Bun (this project includes a Bun lockfile; any manager works but commands vary)

Note: The project was developed with Vite and requires a modern Node toolchain. Bun is supported but optional.

## Installation

Open a terminal (Windows cmd example shown). Replace the package manager command as you prefer.

1) Clone the repo

```cmd
git clone https://github.com/Ahmad-N-Kalaji/SportsCentre.git
cd SportsCentre
```

2) Install dependencies

Using Bun (if you have it):

```cmd
bun install
```

Using npm:

```cmd
npm install
```

Using pnpm:

```cmd
pnpm install
```

## Available scripts

The scripts in `package.json` (use the right package manager prefix if you're using Bun):

- dev — Start Vite dev server (hot reload)
- build — Build production bundle
- build:dev — Build bundle using development mode
- preview — Preview the production build locally
- lint — Run ESLint across the project

Example (Windows cmd):

```cmd
npm run dev
```

Or with Bun:

```cmd
bun run dev
```

If using pnpm:

```cmd
pnpm dev
```

## Running locally

Start dev server and open http://localhost:5173 (Vite default):

```cmd
npm run dev
```

Or (Bun):

```cmd
bun run dev
```

If the port is busy, set `PORT` before running (cmd.exe):

```cmd
set PORT=5174 && npm run dev
```

## Building & previewing production

Build:

```cmd
npm run build
```

Preview locally (after build):

```cmd
npm run preview
```

The `preview` command serves the built production bundle on a local server so you can smoke-test the compiled site.

## Environment variables

This project uses Vite. Any runtime variables you need should be prefixed with `VITE_` and added to an `.env` file at project root. Example:

```
VITE_API_BASE_URL=https://api.example.com
```

Note: This repo does not include required secrets or backend keys by default. Do not commit secrets to git.

## Project structure (key files)

```
src/
├─ assets/             # images
├─ components/         # visible UI components and pages
│  └─ ui/              # primitive UI building blocks
├─ hooks/              # custom hooks
├─ lib/                # utilities
├─ pages/              # top-level route pages
├─ App.tsx
└─ main.tsx
```

Other config files:

- `vite.config.ts` — Vite config
- `tailwind.config.ts` — Tailwind config
- `tsconfig.json` — TypeScript config

## Linting & formatting

Run ESLint:

```cmd
npm run lint
```

Add Prettier if you prefer and integrate with VS Code settings (not included by default).

## Deployment notes

- Build artifacts are generated in `dist/` by `npm run build`.
- Deploy the `dist/` directory to any static host (Netlify, Vercel, GitHub Pages — configure properly for SPA routing).

For SPA routing on static hosts, ensure redirects are handled so all routes point to `index.html`.

## Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit changes with clear messages
4. Open a PR describing the change

Guidelines:

- Keep changes small and focused
- Follow project TypeScript and Tailwind styles
- Add a short description and screenshots (if UI changes) to PR

## Troubleshooting & FAQ

- Q: Dev server not starting? A: Make sure required Node version is installed and the port is free.
- Q: Styling not applied? A: Ensure Tailwind is configured and `index.css` imports Tailwind directives.
- Q: Missing environment variables? A: Create `.env` with `VITE_` prefixes and restart dev server.

If an error references a missing module, run your package manager install again and check `node_modules` or Bun compatibility.

## License

This project uses the MIT License. See `LICENSE` for details.

## Authors

- Ahmad N. Kalaji — maintainer

---

If you'd like, I can also:

- Add a small CONTRIBUTING.md (with PR template)
- Add a quick smoke test script or GitHub Actions workflow to validate builds on PRs

If you want any of those, tell me which to add next.

