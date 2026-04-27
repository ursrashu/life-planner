# Life Planner

A personal life management system — Goals, Daily Habits, and Smart Scheduling.

## Architecture

```
src/
├── components/
│   ├── ui/              # Reusable UI primitives (Button, Input, Modal, Display)
│   └── ErrorBoundary.jsx
├── features/
│   └── planner/         # Feature-scoped components
│       ├── GoalCard.jsx
│       ├── GoalDetail.jsx
│       ├── AddGoalForm.jsx
│       ├── TodayView.jsx
│       ├── GoalsView.jsx
│       └── ScheduleView.jsx
├── hooks/               # Custom React hooks (future)
├── services/
│   ├── storageService.js   # localStorage abstraction (swap for Supabase later)
│   └── scheduleService.js  # Pure scheduling logic (fully testable)
├── store/
│   └── plannerStore.js     # Zustand global state
├── tests/
│   ├── setup.js
│   ├── scheduleService.test.js
│   └── goalUtils.test.js
├── utils/
│   ├── constants.js     # Single source of truth
│   ├── date.js          # Date helpers
│   └── goalUtils.js     # Goal calculations
└── App.jsx              # Layout + routing only, no business logic
```

## Stack

- **React 18** + **Vite** — fast builds
- **Zustand** — lightweight global state
- **react-hook-form** — form validation
- **Vitest** + **Testing Library** — unit tests
- **ESLint** + **Prettier** — code quality

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server (http://localhost:5173)
npm run build     # Production build
npm run lint      # Check code quality
npm run format    # Auto-format code
npm test          # Run tests
npm run test:ui   # Tests with visual UI
```

## Deploy to Vercel (Free)

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/life-planner.git
git push -u origin main
```

2. Go to vercel.com → Import repo → Deploy. Done.

## Add to Phone (PWA)

**Android:** Chrome menu → Add to Home Screen  
**iPhone:** Safari Share button → Add to Home Screen

## Future Upgrades

- **Cloud sync**: Replace `storageService.js` with Supabase calls — zero component changes needed
- **Push notifications**: Add service worker for daily reminders  
- **Auth**: Add Clerk for multi-device login
- **More views**: Weekly review, monthly report

## Environment Variables

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
