import { describe, it, expect } from 'vitest'
import { calcMilestoneProgress, calcStreak, calcOverallProgress } from '@/utils/goalUtils'

describe('calcMilestoneProgress', () => {
  it('returns 0 for empty milestones', () => {
    expect(calcMilestoneProgress([])).toBe(0)
  })

  it('returns 100 when all done', () => {
    const ms = [{ done: true }, { done: true }]
    expect(calcMilestoneProgress(ms)).toBe(100)
  })

  it('returns 50 when half done', () => {
    const ms = [{ done: true }, { done: false }]
    expect(calcMilestoneProgress(ms)).toBe(50)
  })
})

describe('calcStreak', () => {
  it('returns 0 for no dates', () => {
    expect(calcStreak([])).toBe(0)
  })

  it('returns 1 for today only', () => {
    const today = new Date().toISOString().slice(0, 10)
    expect(calcStreak([today])).toBe(1)
  })

  it('returns 0 if today is missing', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
    expect(calcStreak([yesterday])).toBe(0)
  })
})

describe('calcOverallProgress', () => {
  it('returns 0 for no goals', () => {
    expect(calcOverallProgress([])).toBe(0)
  })

  it('averages milestone progress across goals', () => {
    const goals = [
      { milestones: [{ done: true }, { done: false }] },
      { milestones: [{ done: true }, { done: true }] },
    ]
    expect(calcOverallProgress(goals)).toBe(75)
  })
})
