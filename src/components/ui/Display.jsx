import { calcStreak } from '@/utils/goalUtils'

export function ProgressRing({ pct, color, size = 48 }) {
  const r = (size - 6) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (pct / 100) * circ
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-label={`${pct}% complete`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1e1e28" strokeWidth={3} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={3}
        strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        strokeLinecap="round"
      />
    </svg>
  )
}

export function StreakBadge({ streakDates }) {
  const streak = calcStreak(streakDates)
  return (
    <span style={{ fontSize: 11, color: streak > 0 ? '#F0A05A' : '#444', letterSpacing: 1 }}>
      {streak > 0 ? `🔥 ${streak}d streak` : 'No streak yet'}
    </span>
  )
}

export function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 10, color: '#555', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>
      {children}
    </div>
  )
}
