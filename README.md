# Tanvyr Nexus

Production-ready AI-powered network and productivity platform built with Next.js 15, TypeScript, Tailwind, Supabase, Prisma, Recharts, Zustand, and Framer Motion.

## Overview

Tanvyr Nexus combines a student productivity workspace (planner, assignments, goals, notes, GPA tracking) with a networking toolkit (IPv4/IPv6/CIDR tools, a subnetting quiz, and a topology simulator) and an AI assistant panel, in one dashboard.

## Features
- AI Dashboard with assistant panel, command bar, and smart summaries
- Advanced Pomodoro workflow with analytics support
- Network toolkit (IPv4/IPv6/CIDR/quiz/topology simulator modules)
- Student workspace (planner, assignments, goals, notes, GPA)
- File & device system with LAN-style sharing UX
- Supabase-ready authentication and cloud sync architecture

## Getting Started
```bash
npm install
cp .env.example .env.local
npm run prisma:generate
npm run dev
```

## Environment Variables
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
- The AI assistant panel requires its own model/API configuration beyond the environment variables listed above (see in-app settings).

## License

MIT — see [`LICENSE`](./LICENSE).

## Author

Tanvir Hasan
