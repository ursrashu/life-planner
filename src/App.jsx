import { useState, useEffect, Suspense } from 'react'
import { usePlannerStore } from '@/store/plannerStore'
import { calcOverallProgress } from '@/utils/goalUtils'
import { formatFullDate } from '@/utils/date'
import { VIEWS } from '@/utils/constants'
import { Button } from '@/components/ui/Button'
import { GoalDetail } from '@/features/planner/GoalDetail'
import { AddGoalForm } from '@/features/planner/AddGoalForm'
import { TodayView } from '@/features/planner/TodayView'
import { GoalsView } from '@/features/planner/GoalsView'
import { ScheduleView } from '@/features/planner/ScheduleView'

function Spinner() {
  return <div style={{ color: '#444', textAlign: 'center', padding: 40, fontSize: 13 }}>Loading…</div>
}

export default function App() {
  const goals = usePlannerStore((s) => s.goals)
  const error = usePlannerStore((s) => s.error)
  const clearError = usePlannerStore((s) => s.clearError)

  const [view, setView] = useState('Today')
  const [selectedGoalId, setSelectedGoalId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)
  const selectedGoal = goals.find((g) => g.id === selectedGoalId) ?? null
  const [animIn, setAnimIn] = useState(false)

  useEffect(() => { setTimeout(() => setAnimIn(true), 60) }, [])

  const overallPct = calcOverallProgress(goals)

  return (
    <div style={{
      minHeight: '100vh', background: '#08080F', color: '#E8E4DC',
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif",
      position: 'relative',
    }}>
      {/* BG gradient */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 10% 0%, #1a140820, transparent 55%), radial-gradient(ellipse at 90% 100%, #0d1a1420, transparent 55%)' }} />

      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: 860, margin: '0 auto', padding: '32px 18px 60px',
        opacity: animIn ? 1 : 0, transform: animIn ? 'none' : 'translateY(14px)', transition: 'all 0.55s ease',
      }}>

        {/* Error Banner */}
        {error && (
          <div style={{ marginBottom: 16, padding: '12px 16px', background: '#EF6B6B22', border: '1px solid #EF6B6B44', color: '#EF6B6B', display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            {error}
            <button onClick={clearError} style={{ background: 'none', border: 'none', color: '#EF6B6B', cursor: 'pointer' }}>✕</button>
          </div>
        )}

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 4, color: '#C9A84C', marginBottom: 6 }}>بسم الله</div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 400, color: '#F0EBE0', letterSpacing: -0.3 }}>Life Planner</h1>
            <div style={{ fontSize: 12, color: '#444', marginTop: 5 }}>{formatFullDate(new Date())}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, color: '#555', letterSpacing: 1.5, marginBottom: 4 }}>OVERALL</div>
            <div style={{ fontSize: 26, color: '#C9A84C' }}>{overallPct}%</div>
            <div style={{ width: 80, height: 1, background: '#1e1e28', marginTop: 6, marginLeft: 'auto' }}>
              <div style={{ width: `${overallPct}%`, height: '100%', background: '#C9A84C', transition: 'width 0.8s' }} />
            </div>
          </div>
        </div>

        {/* Nav */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 28, borderBottom: '1px solid #1a1a26' }}>
          {VIEWS.map((v) => (
            <button key={v} onClick={() => setView(v)} style={{
              padding: '10px 22px', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase',
              background: 'none', border: 'none',
              borderBottom: view === v ? '2px solid #C9A84C' : '2px solid transparent',
              color: view === v ? '#C9A84C' : '#555',
              cursor: 'pointer', fontFamily: 'inherit', marginBottom: -1, transition: 'color 0.2s',
            }}>{v}</button>
          ))}
          <div style={{ flex: 1 }} />
          <Button onClick={() => setShowForm(true)} style={{ alignSelf: 'center', marginBottom: 4 }}>+ Goal</Button>
        </div>

        {/* Views */}
        <Suspense fallback={<Spinner />}>
          {view === 'Today' && (
            <TodayView
              onGoalClick={(g) => setSelectedGoalId(g.id)}
              onAddGoal={() => setShowForm(true)}
            />
          )}
          {view === 'Goals' && (
            <GoalsView
              onGoalClick={(g) => setSelectedGoalId(g.id)}
              onAddGoal={() => setShowForm(true)}
            />
          )}
          {view === 'Schedule' && <ScheduleView />}
        </Suspense>
      </div>

      {/* Modals */}
      <GoalDetail
        goal={selectedGoal}
        onClose={() => setSelectedGoalId(null)}
        onEdit={() => { setEditingGoal(selectedGoal); setSelectedGoalId(null); setShowForm(true) }}
      />
      <AddGoalForm
        key={editingGoal?.id ?? 'new'}
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingGoal(null) }}
        goal={editingGoal}
      />
    </div>
  )
}
