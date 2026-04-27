import { memo } from 'react'
import { ProgressRing, StreakBadge } from '@/components/ui/Display'
import { getCat, calcMilestoneProgress } from '@/utils/goalUtils'
import { daysLeft } from '@/utils/date'

export const GoalCard = memo(function GoalCard({ goal, onClick }) {
  const cat = getCat(goal.category)
  const pct = calcMilestoneProgress(goal.milestones)
  const days = daysLeft(goal.deadline)
  const overdue = days < 0
  const urgent = !overdue && days <= 30

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      style={{
        background: '#0C0C16',
        border: `1px solid ${cat.color}33`,
        padding: 18,
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.2s, border-color 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.borderColor = cat.color + '77'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'none'
        e.currentTarget.style.borderColor = cat.color + '33'
      }}
    >
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: cat.color }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <span style={{ fontSize: 18 }}>{cat.icon}</span>
        <ProgressRing pct={pct} color={cat.color} size={38} />
      </div>

      <div style={{ fontSize: 15, color: '#F0EBE0', marginBottom: 4, lineHeight: 1.3 }}>{goal.title}</div>
      <div style={{ fontSize: 10, color: cat.color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>
        {cat.label} · {goal.rhythm}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: '#444' }}>
          {goal.milestones.filter((m) => m.done).length}/{goal.milestones.length} milestones
        </span>
        <span style={{ fontSize: 11, color: overdue ? '#EF6B6B' : urgent ? '#F0A05A' : '#555' }}>
          {overdue ? `${Math.abs(days)}d overdue` : `${days}d left`}
        </span>
      </div>

      <div style={{ marginTop: 10, height: 1, background: '#1a1a26' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: cat.color, transition: 'width 0.6s' }} />
      </div>

      <div style={{ marginTop: 8 }}>
        <StreakBadge streakDates={goal.streakDates} />
      </div>
    </div>
  )
})
