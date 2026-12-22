# Tanvyr Nexus

An early front-end prototype of a student productivity and networking dashboard, built with Next.js 16, TypeScript, Tailwind CSS, and Recharts.

## Overview

The pages, navigation, and layout are in place. Most of the tools shown on them are not built yet: they appear as labelled boxes. The data on screen is sample data from `src/data/demo.ts`.

## What works

- Landing page with a link to the dashboard
- Sidebar navigation between six pages, with the current page highlighted
- Dashboard bar chart of focus minutes per day (sample data)
- Workspace list of assignments with their status (sample data, read-only)
- Files page list of device activity (sample data, read-only)

## Placeholders

These show a title or a short label and do nothing yet:

| Page | Not built |
|---|---|
| Dashboard | AI assistant panel, smart daily summary, natural language command bar |
| Pomodoro | Focus timer, auto break, heatmap, streaks, ambient sounds |
| Network | IPv4 and IPv6 calculators, CIDR visualizer, ping/traceroute simulator, CCNA quiz, topology visualizer |
| Files | LAN-style sharing, uploads, file previews |
| Settings | Profile, OAuth, cloud sync |

There is no AI model or API connected to this project.

## Set up in code, not used by any page

- Supabase browser and server clients (`src/lib/supabase/`)
- Prisma client and a schema with `Profile` and `FocusRecord` models (`src/lib/prisma.ts`, `prisma/schema.prisma`)
- A Zustand store with a command palette flag (`src/store/useAppStore.ts`)

## Getting Started
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

The current pages need none. The unused Supabase and Prisma code reads these:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `DATABASE_URL`

## Scripts
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run prisma:generate`

## Known Limitations

- No automated tests included.
- Nothing is saved: there is no sign-in, database, or sync behind the pages.

## License

MIT — see [`LICENSE`](./LICENSE).

## Author

Tanvir Hasan
