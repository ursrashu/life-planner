import { describe, it, expect } from 'vitest'
import { buildSchedule, getTasksForDate } from '@/services/scheduleService'

const futureDate = (daysFromNow) => {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  return d.toISOString().slice(0, 10)
}

const todayKey = new Date().toISOString().slice(0, 10)

describe('buildSchedule', () => {
  it('returns empty schedule for no goals', () => {
    expect(buildSchedule([])).toEqual({})
  })

  it('schedules daily goal for today', () => {
    const goals = [{
      id: 'g1', title: 'Test', rhythm: 'daily',
      dailyAction: 'Do something', deadline: futureDate(10),
    }]
    const schedule = buildSchedule(goals)
    expect(schedule[todayKey]).toBeDefined()
    expect(schedule[todayKey][0].goalId).toBe('g1')
    expect(schedule[todayKey][0].type).toBe('daily')
  })

  it('schedules weekly goal on today', () => {
    const goals = [{
      id: 'g2', title: 'Weekly', rhythm: 'weekly',
      weeklyAction: 'Review', deadline: futureDate(30),
    }]
    const schedule = buildSchedule(goals)
    expect(schedule[todayKey]).toBeDefined()
    expect(schedule[todayKey][0].type).toBe('weekly')
  })

  it('skips overdue goals', () => {
    const goals = [{
      id: 'g3', title: 'Overdue', rhythm: 'daily',
      dailyAction: 'Do it', deadline: futureDate(-1),
    }]
    const schedule = buildSchedule(goals)
    expect(schedule[todayKey]).toBeUndefined()
  })
})

describe('getTasksForDate', () => {
  it('enriches tasks with goal data and completion status', () => {
    const goals = [{
      id: 'g1', title: 'Test', rhythm: 'daily',
      dailyAction: 'Do something', deadline: futureDate(5), category: 'personal', streakDates: [], milestones: [],
    }]
    const schedule = buildSchedule(goals)
    const completions = { [`g1_${todayKey}`]: true }
    const tasks = getTasksForDate(schedule, todayKey, goals, completions)
    expect(tasks[0].done).toBe(true)
    expect(tasks[0].goal.title).toBe('Test')
  })
})
