import { usePlannerStore } from '@/store/plannerStore'
import { GoalCard } from './GoalCard'

export function GoalsView({ onGoalClick, onAddGoal }) {
  const goals = usePlannerStore((s) => s.goals)

  if (goals.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '56px 0', color: '#444', fontSize: 14 }}>
        No goals yet.{' '}
        <span style={{ color: '#C9A84C', cursor: 'pointer' }} onClick={onAddGoal}>
          Add your first goal →
        </span>
      </div>
    )
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))', gap: 14 }}>
      {goals.map((goal) => (
        <GoalCard key={goal.id} goal={goal} onClick={() => onGoalClick(goal)} />
      ))}
    </div>
  )
}
