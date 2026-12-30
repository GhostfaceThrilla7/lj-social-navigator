# LJ Social Navigator

Interactive decision-based Social Emotional Learning game for ages 5–13.

## Tech Stack

- **Frontend** — Next.js (TypeScript, App Router)
- **Backend & Database** — Supabase
- **Auth** — Supabase Auth
- **Scenario Engine** — Claude API (Anthropic)
- **Voice** — ElevenLabs v2 (integration point, not active in v1)
- **Hosting** — Vercel

## Getting Started

```bash
npm install
cp .env.example .env.local
# fill in .env.local values
npm run dev
```

Then run the 5 migration files in `supabase/migrations/` against your Supabase project (SQL editor, in order 001 → 005).

## Build Order (complete)

1. ✅ Project Infrastructure
2. ✅ Database Architecture
3. ✅ Authentication System
4. ✅ Scenario Engine
5. ✅ Component Library
6. ✅ Screen Assembly
7. ✅ Caregiver Dashboard

All 20 scenarios written. All 12 characters defined. Character art and scene
backgrounds drop into `public/images/` when sliced.
