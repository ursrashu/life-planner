import { getToday, toDateKey } from '@/utils/date'
import { SCHEDULE_LOOKAHEAD } from '@/utils/constants'

/**
 * Pure scheduling engine.
 * Takes goals → returns a schedule map { "YYYY-MM-DD": [ScheduledTask] }
 * Completely decoupled from React — easy to test.
 */

/**
 * @typedef {{ goalId: string, action: string, type: 'daily'|'weekly'|'monthly' }} ScheduledTask
 * @typedef {{ [dateKey: string]: ScheduledTask[] }} Schedule
 */

/**
 * Build a full schedule from a list of goals.
 * Auto-redistributes whenever goals change.
 * @param {import('@/store/plannerStore').Goal[]} goals
 * @returns {Schedule}
 */
export function buildSchedule(goals) {
  const schedule = {}
  const today = getToday()

  const addTask = (dateKey, task) => {
    if (!schedule[dateKey]) schedule[dateKey] = []
    schedule[dateKey].push(task)
  }

  goals.forEach((goal) => {
    const deadline = new Date(goal.deadline)
    deadline.setHours(0, 0, 0, 0)
    if (deadline < today) return // skip overdue goals from scheduling

    const daysUntilDeadline = Math.ceil((deadline - today) / 86400000)

    if (goal.rhythm === 'daily') {
      const limit = Math.min(daysUntilDeadline, SCHEDULE_LOOKAHEAD.daily)
      for (let i = 0; i <= limit; i++) {
        const d = new Date(today)
        d.setDate(d.getDate() + i)
        addTask(toDateKey(d), {
          goalId: goal.id,
          action: goal.dailyAction || goal.title,
          type: 'daily',
        })
      }
    } else if (goal.rhythm === 'weekly') {
      const weeks = Math.ceil(daysUntilDeadline / 7)
      for (let w = 0; w < Math.min(weeks, SCHEDULE_LOOKAHEAD.weekly); w++) {
        const d = new Date(today)
        d.setDate(d.getDate() + w * 7)
        addTask(toDateKey(d), {
          goalId: goal.id,
          action: goal.weeklyAction || goal.title,
          type: 'weekly',
        })
      }
    } else if (goal.rhythm === 'monthly') {
      const months = Math.ceil(daysUntilDeadline / 30)
      for (let m = 0; m < Math.min(months, SCHEDULE_LOOKAHEAD.monthly); m++) {
        const d = new Date(today)
        d.setDate(d.getDate() + m * 30)
        addTask(toDateKey(d), {
          goalId: goal.id,
          action: goal.monthlyAction || goal.title,
          type: 'monthly',
        })
      }
    }
  })

  return schedule
}

/**
 * Get tasks for a specific date, enriched with goal data.
 * @param {Schedule} schedule
 * @param {string} dateKey
 * @param {import('@/store/plannerStore').Goal[]} goals
 * @param {{ [key: string]: boolean }} completions
 */
export function getTasksForDate(schedule, dateKey, goals, completions) {
  const tasks = schedule[dateKey] || []
  return tasks
    .map((t) => ({
      ...t,
      goal: goals.find((g) => g.id === t.goalId),
      done: !!completions[`${t.goalId}_${dateKey}`],
    }))
    .filter((t) => t.goal)
}
