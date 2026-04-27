# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start Vite dev server at http://localhost:5173
npm run build        # Production build to dist/
npm run preview      # Preview production build locally
npm run lint         # ESLint with --max-warnings 0 (zero warnings allowed)
npm run format       # Prettier auto-format src/
npm test             # Vitest in watch mode
npm run test:ui      # Vitest visual dashboard
npm run test:coverage  # Coverage report (text + HTML)
```

To run a single test file:
```bash
npx vitest run src/tests/scheduleService.test.js
```

## Architecture

This is a personal life-planning PWA: offline-first, mobile-first, localStorage-backed. No backend, no routing library, no CSS framework.

### State & Data Flow

All state lives in a single Zustand store (`src/store/plannerStore.js`). Components read from it via `usePlannerStore()` and call actions directly — no prop drilling. The store auto-persists to localStorage through `storageService`, which is a thin wrapper designed to be swapped for Supabase with zero component changes.

```
Component action → usePlannerStore action → Zustand set() → storageService.save() → localStorage
```

### View Routing

There is no `react-router-dom`. Views (Today / Goals / Schedule) are controlled by a local `view` state variable in `App.jsx`. Tab navigation updates this variable; each view is a feature component that conditionally renders.

### Scheduling Engine

`src/services/scheduleService.js` is a pure function module — no React, no side effects. It takes goals and a date, applies lookahead limits (daily: 90d, weekly: 12w, monthly: 12m from `constants.js`), and returns a schedule map. This is the core business logic and is fully unit-tested. Keep it decoupled from React.

### Key Data Shape

Goal objects stored in the Zustand store:
```js
{
  id: string,                  // uid from goalUtils.js
  title: string,
  category: string,            // one of CATEGORIES keys (deen|finance|career|health|family|learning|home|other)
  deadline: 'YYYY-MM-DD',
  rhythm: 'daily'|'weekly'|'monthly',
  dailyAction?: string,
  weeklyAction?: string,
  monthlyAction?: string,
  milestones: [{ id, text, done }],
  streakDates: ['YYYY-MM-DD']  // completion history
}
```

Completion records are keyed as `${goalId}_${dateKey}` in a separate `completions` map on the store.

### Styling

All styling is via inline `style` props — no CSS files, no Tailwind, no CSS modules. The theme is dark navy (`#08080F` bg, `#E8E4DC` text, `#C9A84C` gold accent) with a serif font stack. Category colors are defined in `src/utils/constants.js` and are the single source of truth.

### Source Map

| Path | Role |
|------|------|
| `src/App.jsx` | Root layout, view state, modal orchestration |
| `src/store/plannerStore.js` | Zustand store, all actions, default seed data |
| `src/services/scheduleService.js` | Pure scheduling logic — primary business logic |
| `src/services/storageService.js` | localStorage abstraction (future Supabase target) |
| `src/utils/constants.js` | CATEGORIES, RHYTHMS, VIEWS, SCHEDULE_LOOKAHEAD — single source of truth |
| `src/utils/date.js` | Date helpers (getToday, getTodayKey, daysLeft, getWeekDays) |
| `src/utils/goalUtils.js` | Goal math (uid, streak calc, milestone progress, overall progress) |
| `src/features/planner/` | View components (TodayView, GoalsView, ScheduleView, AddGoalForm, GoalDetail) |
| `src/components/ui/` | Reusable primitives (Button, Input, Modal, Display) |
| `src/tests/` | Vitest tests, co-located under tests/ |

## Linting & Formatting

- ESLint: React best practices, `no-unused-vars` on, `no-console` allows `warn`/`error`
- Prettier: 2-space indent, single quotes, 100-char line width, no semicolons, trailing commas (ES5)
- Lint is enforced at zero warnings — fix before committing

## Deployment

Deployed on Vercel. `vercel.json` rewrites all routes to `/` for SPA routing. Copy `.env.example` to `.env.local` before running locally.
