import { CATEGORIES } from './constants'

export function uid() {
  return Math.random().toString(36).slice(2, 9)
}

export function getCat(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1]
}

export function calcMilestoneProgress(milestones) {
  if (!milestones.length) return 0
  return Math.round((milestones.filter((m) => m.done).length / milestones.length) * 100)
}

export function calcStreak(streakDates) {
  if (!streakDates?.length) return 0
  let streak = 0
  const d = new Date()
  let key = d.toISOString().slice(0, 10)
  while (streakDates.includes(key)) {
    streak++
    d.setUTCDate(d.getUTCDate() - 1)
    key = d.toISOString().slice(0, 10)
  }
  return streak
}

export function calcOverallProgress(goals) {
  if (!goals.length) return 0
  return Math.round(
    goals.reduce((acc, g) => acc + calcMilestoneProgress(g.milestones), 0) / goals.length
  )
}
