import { Modal, ModalHeader } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { StreakBadge, SectionLabel } from '@/components/ui/Display'
import { getCat, calcMilestoneProgress } from '@/utils/goalUtils'
import { daysLeft, formatDate } from '@/utils/date'
import { usePlannerStore } from '@/store/plannerStore'

export function GoalDetail({ goal, onClose, onEdit }) {
  const toggleMilestone = usePlannerStore((s) => s.toggleMilestone)
  const deleteGoal = usePlannerStore((s) => s.deleteGoal)

  if (!goal) return null

  const cat = getCat(goal.category)
  const pct = calcMilestoneProgress(goal.milestones)
  const days = daysLeft(goal.deadline)
  const overdue = days < 0

  function handleDelete() {
    deleteGoal(goal.id)
    onClose()
  }

  return (
    <Modal isOpen={!!goal} onClose={onClose} maxWidth={500}>
      {/* Top accent */}
      <div style={{ height: 2, background: cat.color, position: 'absolute', top: 0, left: 0, right: 0 }} />

      <ModalHeader title={goal.title} onClose={onClose} />

      <div style={{ fontSize: 10, color: cat.color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>
        {cat.icon} {cat.label} · {goal.rhythm}
      </div>

      {goal.description && (
        <p style={{ fontSize: 13, color: '#777', lineHeight: 1.65, marginBottom: 18 }}>{goal.description}</p>
      )}

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 18, flexWrap: 'wrap' }}>
        {[
          ['Deadline', formatDate(goal.deadline)],
          ['Days Left', overdue ? `${Math.abs(days)}d overdue` : `${days}d`],
          ['Progress', `${pct}%`],
        ].map(([k, v]) => (
          <div key={k}>
            <div style={{ fontSize: 9, color: '#444', letterSpacing: 2, textTransform: 'uppercase' }}>{k}</div>
            <div style={{
              fontSize: 14, marginTop: 3,
              color: k === 'Days Left' && overdue ? '#EF6B6B' : k === 'Progress' ? cat.color : '#D8D4CC',
            }}>{v}</div>
          </div>
        ))}
        <div>
          <div style={{ fontSize: 9, color: '#444', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 3 }}>Streak</div>
          <StreakBadge streakDates={goal.streakDates} />
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 1, background: '#1a1a26', marginBottom: 20 }}>
        <div style={{ height: '100%', width: `${pct}%`, background: cat.color, transition: 'width 0.6s' }} />
      </div>

      {/* Daily action */}
      {goal.rhythm === 'daily' && goal.dailyAction && (
        <div style={{ marginBottom: 18, padding: '10px 14px', border: `1px solid ${cat.color}33`, background: `${cat.color}09` }}>
          <div style={{ fontSize: 10, color: cat.color, letterSpacing: 2, marginBottom: 4 }}>DAILY ACTION</div>
          <div style={{ fontSize: 13, color: '#C0BBB3' }}>{goal.dailyAction}</div>
        </div>
      )}

      {/* Milestones */}
      <SectionLabel>Milestones</SectionLabel>
      {goal.milestones.length === 0 && (
        <div style={{ fontSize: 13, color: '#444' }}>No milestones added.</div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 22 }}>
        {goal.milestones.map((m) => (
          <div
            key={m.id}
            role="checkbox"
            aria-checked={m.done}
            tabIndex={0}
            onClick={() => toggleMilestone(goal.id, m.id)}
            onKeyDown={(e) => e.key === 'Enter' && toggleMilestone(goal.id, m.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '9px 12px',
              border: `1px solid ${m.done ? cat.color + '44' : '#1a1a26'}`,
              background: m.done ? `${cat.color}0C` : 'transparent',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            <div style={{
              width: 13, height: 13, border: `1px solid ${m.done ? cat.color : '#333'}`,
              background: m.done ? cat.color : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, fontSize: 8, color: '#08080F', transition: 'all 0.2s',
            }}>
              {m.done ? '✓' : ''}
            </div>
            <span style={{
              fontSize: 13, color: m.done ? '#555' : '#C0BBB3',
              textDecoration: m.done ? 'line-through' : 'none', transition: 'all 0.2s',
            }}>
              {m.text}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button variant="ghost" onClick={onEdit}>Edit Goal</Button>
        <Button variant="danger" onClick={handleDelete}>Delete Goal</Button>
      </div>
    </Modal>
  )
}
