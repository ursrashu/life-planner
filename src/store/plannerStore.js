import { create } from 'zustand'
import { storageService } from '@/services/storageService'
import { uid } from '@/utils/goalUtils'
import { getTodayKey } from '@/utils/date'

/**
 * @typedef {{
 *   id: string,
 *   title: string,
 *   category: string,
 *   deadline: string,
 *   description: string,
 *   rhythm: 'daily'|'weekly'|'monthly',
 *   dailyAction?: string,
 *   weeklyAction?: string,
 *   monthlyAction?: string,
 *   milestones: { id: string, text: string, done: boolean }[],
 *   streakDates: string[],
 * }} Goal
 */

const DEFAULT_GOALS = [
  {
    id: 'g1',
    title: 'Memorize Juz Amma',
    category: 'deen',
    deadline: '2025-12-31',
    description: 'Complete 30th Juz with proper tajweed',
    rhythm: 'daily',
    dailyAction: 'Revise & memorize 1 page',
    milestones: [
      { id: 'm1', text: 'Memorize last 10 surahs', done: true },
      { id: 'm2', text: 'Memorize middle surahs', done: false },
      { id: 'm3', text: 'Full revision with tajweed', done: false },
    ],
    streakDates: [],
  },
  {
    id: 'g2',
    title: 'Buy a Home',
    category: 'finance',
    deadline: '2030-06-30',
    description: 'Save for halal home purchase via Musharakah',
    rhythm: 'monthly',
    monthlyAction: 'Review savings & track halal financing options',
    milestones: [
      { id: 'm4', text: 'Build ₹5L emergency fund', done: true },
      { id: 'm5', text: 'Save ₹20L down payment', done: false },
      { id: 'm6', text: 'Research Islamic financing', done: false },
      { id: 'm7', text: 'Finalize property location', done: false },
    ],
    streakDates: [],
  },
  {
    id: 'g3',
    title: 'Master System Design',
    category: 'career',
    deadline: '2025-09-30',
    description: 'Deep knowledge of distributed systems for senior roles',
    rhythm: 'daily',
    dailyAction: 'Study 45 mins — read / practice / build',
    milestones: [
      { id: 'm8', text: 'Complete URL shortener project', done: true },
      { id: 'm9', text: 'Build chat app architecture', done: true },
      { id: 'm10', text: 'Study database sharding', done: false },
      { id: 'm11', text: 'Mock system design interviews', done: false },
    ],
    streakDates: [],
  },
]

function loadInitialState() {
  const saved = storageService.load()
  if (saved) return saved
  return { goals: DEFAULT_GOALS, completions: {} }
}

function persist(state) {
  storageService.save({ goals: state.goals, completions: state.completions })
}

export const usePlannerStore = create((set) => ({
  ...loadInitialState(),
  error: null,

  // ── Goals ──────────────────────────────────────────────

  addGoal: (formData) => {
    const goal = { ...formData, id: uid(), streakDates: [] }
    set((s) => {
      const next = { ...s, goals: [goal, ...s.goals] }
      persist(next)
      return next
    })
  },

  updateGoal: (goalId, formData) => {
    set((s) => {
      const goals = s.goals.map((g) =>
        g.id !== goalId ? g : { ...g, ...formData }
      )
      const next = { ...s, goals }
      persist(next)
      return next
    })
  },

  deleteGoal: (goalId) => {
    set((s) => {
      const next = { ...s, goals: s.goals.filter((g) => g.id !== goalId) }
      persist(next)
      return next
    })
  },

  toggleMilestone: (goalId, milestoneId) => {
    set((s) => {
      const goals = s.goals.map((g) =>
        g.id !== goalId
          ? g
          : { ...g, milestones: g.milestones.map((m) => (m.id === milestoneId ? { ...m, done: !m.done } : m)) }
      )
      const next = { ...s, goals }
      persist(next)
      return next
    })
  },

  // ── Completions & Streaks ──────────────────────────────

  toggleCompletion: (goalId) => {
    const todayKey = getTodayKey()
    const compKey = `${goalId}_${todayKey}`
    set((s) => {
      const wasCompleted = !!s.completions[compKey]
      const completions = { ...s.completions, [compKey]: !wasCompleted }

      const goals = s.goals.map((g) => {
        if (g.id !== goalId) return g
        const streakDates = wasCompleted
          ? g.streakDates.filter((d) => d !== todayKey)
          : [...new Set([...g.streakDates, todayKey])]
        return { ...g, streakDates }
      })

      const next = { ...s, goals, completions }
      persist(next)
      return next
    })
  },

  // ── Error handling ────────────────────────────────────

  setError: (msg) => set({ error: msg }),
  clearError: () => set({ error: null }),
}))
