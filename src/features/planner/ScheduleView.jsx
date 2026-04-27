import { useState, useMemo } from 'react'
import { usePlannerStore } from '@/store/plannerStore'
import { buildSchedule, getTasksForDate } from '@/services/scheduleService'
import { Button } from '@/components/ui/Button'
import { getCat } from '@/utils/goalUtils'
import { getTodayKey, getWeekDays } from '@/utils/date'

export function ScheduleView() {
  const goals = usePlannerStore((s) => s.goals)
  const completions = usePlannerStore((s) => s.completions)
  const toggleCompletion = usePlannerStore((s) => s.toggleCompletion)

  const [weekOffset, setWeekOffset] = useState(0)
  const todayKey = getTodayKey()
  const weekDays = getWeekDays(weekOffset)

  const schedule = useMemo(() => buildSchedule(goals), [goals])

  const rangeLabel = `${weekDays[0].date.toLocaleDateString('en-IN', { month: 'long', day: 'numeric' })} – ${weekDays[6].date.toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}`

  return (
    <div>
      {/* Week nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ fontSize: 13, color: '#666' }}>{rangeLabel}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="ghost" onClick={() => setWeekOffset((o) => o - 1)} style={{ padding: '5px 12px', fontSize: 13 }}>‹</Button>
          <Button
            variant="ghost"
            onClick={() => setWeekOffset(0)}
            style={{ padding: '5px 12px', fontSize: 11, letterSpacing: 1, color: weekOffset === 0 ? '#C9A84C' : '#555' }}
          >
            TODAY
          </Button>
          <Button variant="ghost" onClick={() => setWeekOffset((o) => o + 1)} style={{ padding: '5px 12px', fontSize: 13 }}>›</Button>
        </div>
      </div>

      {/* Days */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {weekDays.map(({ key, label }) => {
          const isToday = key === todayKey
          const tasks = getTasksForDate(schedule, key, goals, completions)

          return (
            <div key={key} style={{ border: `1px solid ${isToday ? '#C9A84C44' : '#1a1a26'}`, background: isToday ? '#C9A84C08' : '#0C0C16' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 16px', borderBottom: tasks.length ? '1px solid #111' : 'none' }}>
                <div style={{ minWidth: 90, fontSize: 12, color: isToday ? '#C9A84C' : '#555', letterSpacing: 1 }}>
                  {isToday ? '▸ TODAY' : label.toUpperCase()}
                </div>
                {tasks.length === 0
                  ? <span style={{ fontSize: 12, color: '#333' }}>Rest day</span>
                  : <span style={{ fontSize: 11, color: '#444' }}>{tasks.filter((t) => t.done).length}/{tasks.length} done</span>
                }
              </div>

              {tasks.map((task, ti) => {
                const cat = getCat(task.goal.category)
                return (
                  <div
                    key={ti}
                    onClick={() => isToday && toggleCompletion(task.goalId)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '9px 16px 9px 28px',
                      borderTop: ti > 0 ? '1px solid #111' : 'none',
                      cursor: isToday ? 'pointer' : 'default',
                      background: task.done ? `${cat.color}08` : 'transparent',
                    }}
                  >
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: task.done ? cat.color : '#333', flexShrink: 0 }} />
                    <span style={{
                      flex: 1, fontSize: 13,
                      color: task.done ? '#555' : '#C0BBB3',
                      textDecoration: task.done ? 'line-through' : 'none',
                    }}>
                      {task.action}
                    </span>
                    <span style={{ fontSize: 9, color: cat.color, letterSpacing: 1.5 }}>{cat.label.toUpperCase()}</span>
                    <span style={{ fontSize: 9, color: '#333', letterSpacing: 1, padding: '1px 6px', border: '1px solid #1e1e28', textTransform: 'uppercase' }}>
                      {task.type}
                    </span>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: 20, padding: '12px 16px', border: '1px solid #1a1a26', fontSize: 12, color: '#444', display: 'flex', gap: 10, alignItems: 'center' }}>
        <span style={{ color: '#4CAF7D' }}>↺</span>
        Schedule auto-adjusts whenever you add or remove goals.
      </div>
    </div>
  )
}
