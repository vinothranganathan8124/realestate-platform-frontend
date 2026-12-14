# Real Estate Platform Frontend

Next.js App Router frontend for a real estate listing platform.

## Requirements

- Node.js 20.9 or newer
- npm

## Setup

```bash
npm ci
Copy-Item .env.example .env.local
npm run dev
```

On macOS or Linux, use `cp .env.example .env.local` instead of `Copy-Item`.

Open http://localhost:3000. Browser requests use the same-origin `/api` route, which Next.js proxies to `http://localhost:5000/api` by default. Set `API_PROXY_TARGET` in `.env.local` if the backend host changes. Restart Next.js after changing it.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run start` serves a production build.
- `npm run lint` runs ESLint.

Application source is under `src/`; Next.js configuration, package files, and `public/` remain at the repository root.
