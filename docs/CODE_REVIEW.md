# LJ Social Navigator — Code Review & Architecture Guide

> A reviewer's map to the codebase. Read this first.

## What this is

An interactive Social Emotional Learning (SEL) game for ages 5–13. The player guides
LJ through everyday social situations — friendships, peer pressure, manipulation,
bullying, big feelings — one choice at a time. A caregiver dashboard tracks progress
and provides conversation starters.

## Status: COMPLETE & BUILDING

- ✅ `npm run type-check` — zero errors
- ✅ `npm run build` — all 18 routes compile cleanly
- All 20 scenarios written. All 12 characters defined.
- Art and audio are integration-ready (drop into `public/`).

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js (App Router, TypeScript) |
| Styling | Tailwind v4 + custom design tokens |
| Database & Auth | Supabase (Postgres + RLS) |
| Scenario content | TypeScript data files (not DB-seeded) |
| Hosting target | Vercel |

## How to run

```bash
npm install
cp .env.example .env.local      # fill in Supabase keys
# In Supabase SQL editor, run migrations 001→005 in order
npm run dev
```

## Architecture at a glance

```
src/
  app/                    Next.js routes (App Router)
    (auth)/               login, signup
    (game)/               onboarding, play, play/select, play/hall
    (dashboard)/caregiver child profiles, per-child dashboard, settings
    api/                  scenario start/action, progress, dashboard, auth callback
  components/
    ui/                   Button, Card, InsightStar, EmotionFace, ProgressBar
    game/                 the whole game loop, broken into one component per step
    auth/                 forms + sign out
    caregiver/            dashboard widgets
  lib/
    supabase/             browser + server + middleware clients
    game-engine/          PURE state machine + persistence layer (separated)
    safe-space/           safe space detection (pure functions)
    auth/                 server actions + queries
    dashboard/            dashboard queries + conversation guide builder
  data/
    scenarios/            20 scenario data files + registry
    characters/           12 characters
  types/                  index.ts (domain) + database.ts (Supabase shape)
  constants/              thresholds, level ranges
  hooks/                  useAuth, useGameSession
supabase/migrations/      5 SQL migrations (schema, RLS, triggers, functions)
```

## Key design decisions a reviewer should know

1. **The game engine is split in two on purpose.**
   `lib/game-engine/state-machine.ts` is 100% pure — no DB, no side effects, fully
   testable. `lib/game-engine/session.ts` handles all Supabase reads/writes. This
   separation is intentional and should be preserved.

2. **Scenarios are TypeScript, not database rows.**
   Content lives in `data/scenarios/`. The DB only stores *what the child did*, never
   the scenario content itself. This keeps content versioned in git and reviewable.

3. **Safe Space Check is a child-safety feature.**
   See `lib/safe-space/`. Triggers on 3+ consecutive negative choices in
   bullying/manipulation scenarios, 3+ bully replays per session, or 3+ low-mood
   check-ins. Delivered warmly in-game by the narrator; never alarmist; never asks the
   child if they are being bullied; no crisis resources shown in the child UI. The
   caregiver dashboard logs it as an informational heads-up only.

4. **Emotion check-ins are always about LJ, never the child.**
   This is deliberate — it lets a child name feelings safely at one remove. Appears on
   even-numbered scenarios.

5. **COPPA-minded.**
   Children use *adventure names* only — never real names (enforced in the form and
   the schema comment). Full data deletion cascades via `ON DELETE CASCADE` and a
   one-button delete on each child profile. No ads, no data sharing.

6. **Row Level Security everywhere.**
   Every child-data table has RLS scoping rows to the owning caregiver
   (migration 004). A caregiver can never read another caregiver's child data.

7. **Database triggers do bookkeeping automatically** (migration 005):
   caregiver profile auto-created on signup; child_progress row auto-created per child;
   daily caregiver_session upserted on scenario completion; star totals auto-incremented
   on insight_star insert.

## The core game loop (one component per step)

`scene-intro → pause-moment → investigation → decision → outcome → reflection →
(emotion-checkin on even scenarios) → replay-prompt → complete`

Orchestrated by `components/game/PlayScreen.tsx` using the `useGameSession` hook, which
wraps the pure state machine.

## Audit hardening applied (v1.1)

A full production audit was run against this codebase. Fixes applied:

- **Pause-moment step redesigned** — previously rendered the choice panel and silently
  discarded taps; now a dedicated no-choice beat that teaches pausing before acting.
- **Persistence fully wired** — `/play?child={id}` associates play with a child profile;
  PlayScreen creates a session and persists every choice, check-in, and completion via
  the API (fire-and-forget, so network failures never block a child's play).
- **All API routes hardened** — 401 on unauthenticated calls, ownership verified through
  RLS-scoped lookups, malformed JSON returns 400 instead of crashing, action and emotion
  values validated against allow-lists.
- **Database trigger bug fixed** — insight stars earned mid-scenario previously updated a
  daily-session row that didn't exist yet, silently losing counts; now upserts.
- **Emotion check-ins realigned** — exactly on even-numbered scenarios (2–20) per design.
- **Character card colors realigned** — every profile card now matches the locked color
  psychology chart (Kelly green, Ava purple, Trevor grey/red, etc.).
- **Star double-count guard** — replaying a scenario can no longer inflate the client
  star display.
- **Stale-closure elimination** — the game hook now uses functional state updates.
- **Accessibility** — `prefers-reduced-motion` respected, visible keyboard focus on all
  interactive elements, star awards announced via `role="status"`, viewed investigation
  clues visibly marked.
- **UX** — "Start Adventure" button on each child's dashboard page opens the game in
  that child's persistent context.

## What's intentionally not here yet

- **Character art / scene backgrounds** — components use emoji + color tokens as
  placeholders; real PNGs drop into `public/images/`. The 3 scene backgrounds and 12
  character sheets exist outside the repo, ready to slice.
- **Voice (ElevenLabs)** — integration point only; not active in v1.
- **Live persistence wiring in PlayScreen** — the API routes (`api/scenarios/action`)
  are complete and the engine persists; PlayScreen currently runs the loop client-side
  and is wired to call those routes when a real child session id is present.

## Suggested review order

1. `src/types/index.ts` — the domain model
2. `src/data/scenarios/scenario-01.ts` and `scenario-20.ts` — content shape
3. `src/lib/game-engine/state-machine.ts` — the pure loop
4. `src/lib/safe-space/index.ts` — the child-safety logic
5. `supabase/migrations/004_row_level_security.sql` — the data protection
6. `src/components/game/PlayScreen.tsx` — how it all comes together
