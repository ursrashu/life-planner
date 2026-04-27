import { useMemo } from 'react'
import { usePlannerStore } from '@/store/plannerStore'
import { buildSchedule, getTasksForDate } from '@/services/scheduleService'
import { ProgressRing, StreakBadge } from '@/components/ui/Display'
import { getCat } from '@/utils/goalUtils'
import { getTodayKey, daysLeft } from '@/utils/date'

export function TodayView({ onGoalClick, onAddGoal }) {
  const goals = usePlannerStore((s) => s.goals)
  const completions = usePlannerStore((s) => s.completions)
  const toggleCompletion = usePlannerStore((s) => s.toggleCompletion)

  const todayKey = getTodayKey()

  const schedule = useMemo(() => buildSchedule(goals), [goals])
  const todayTasks = useMemo(
    () => getTasksForDate(schedule, todayKey, goals, completions),
    [schedule, todayKey, goals, completions]
  )

  const done = todayTasks.filter((t) => t.done).length
  const pct = todayTasks.length ? Math.round((done / todayTasks.length) * 100) : 0

  const upcomingDeadlines = goals.filter((g) => {
    const d = daysLeft(g.deadline)
    return d >= 0 && d <= 30
  })

  const motivation =
    pct === 100 ? '✓ All done for today!' : pct > 50 ? 'More than halfway there, keep going!' : 'Let\'s get started'

  return (
    <div>
      {/* Summary card */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28,
        padding: '18px 20px', border: '1px solid #1a1a26', background: '#0C0C16',
      }}>
        <ProgressRing pct={pct} color="#C9A84C" size={56} />
        <div>
          <div style={{ fontSize: 18, color: '#F0EBE0', fontWeight: 400 }}>
            {done}/{todayTasks.length} tasks done today
          </div>
          <div style={{ fontSize: 12, color: '#555', marginTop: 4 }}>{motivation}</div>
        </div>
      </div>

      {/* Task list */}
      {todayTasks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: '#444', fontSize: 14 }}>
          No tasks scheduled for today.{' '}
          <span style={{ color: '#C9A84C', cursor: 'pointer' }} onClick={onAddGoal}>Add a goal →</span>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {todayTasks.map((task) => {
            const cat = getCat(task.goal.category)
            return (
              <div
                key={task.goalId}
                role="checkbox"
                aria-checked={task.done}
                tabIndex={0}
                onClick={() => toggleCompletion(task.goalId)}
                onKeyDown={(e) => e.key === 'Enter' && toggleCompletion(task.goalId)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 16px',
                  border: `1px solid ${task.done ? cat.color + '44' : '#1a1a26'}`,
                  background: task.done ? `${cat.color}09` : '#0C0C16',
                  transition: 'all 0.25s', cursor: 'pointer',
                }}
              >
                <div style={{
                  width: 18, height: 18, border: `1.5px solid ${task.done ? cat.color : '#333'}`,
                  background: task.done ? cat.color : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, fontSize: 10, color: '#08080F', transition: 'all 0.2s',
                }}>
                  {task.done ? '✓' : ''}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 14, color: task.done ? '#555' : '#E0DCD4',
                    textDecoration: task.done ? 'line-through' : 'none', transition: 'all 0.2s',
                  }}>
                    {task.action}
                  </div>
                  <div
                    style={{ fontSize: 11, color: cat.color, marginTop: 3, letterSpacing: 1, cursor: 'pointer' }}
                    onClick={(e) => { e.stopPropagation(); onGoalClick(task.goal) }}
                  >
                    {cat.icon} {task.goal.title}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <div style={{ fontSize: 9, letterSpacing: 2, color: '#333', padding: '2px 7px', border: '1px solid #222', textTransform: 'uppercase' }}>
                    {task.type}
                  </div>
                  <StreakBadge streakDates={task.goal.streakDates} />
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Upcoming deadlines */}
      {upcomingDeadlines.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <div style={{ fontSize: 10, color: '#F0A05A', letterSpacing: 3, marginBottom: 12, textTransform: 'uppercase' }}>
            ⚠ Deadlines within 30 days
          </div>
          {upcomingDeadlines.map((g) => {
            const cat = getCat(g.category)
            return (
              <div
                key={g.id}
                onClick={() => onGoalClick(g)}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 14px', border: '1px solid #F0A05A33', marginBottom: 8, cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: 13 }}>{cat.icon} {g.title}</span>
                <span style={{ fontSize: 11, color: '#F0A05A' }}>{daysLeft(g.deadline)}d left</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
