import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, ModalHeader } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { CATEGORIES, RHYTHMS } from '@/utils/constants'
import { uid } from '@/utils/goalUtils'
import { usePlannerStore } from '@/store/plannerStore'

export function AddGoalForm({ isOpen, onClose, goal }) {
  const addGoal = usePlannerStore((s) => s.addGoal)
  const updateGoal = usePlannerStore((s) => s.updateGoal)
  const isEditing = !!goal
  const [milestones, setMilestones] = useState(goal?.milestones ?? [])
  const [mText, setMText] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: goal
      ? { title: goal.title, category: goal.category, deadline: goal.deadline, description: goal.description ?? '', rhythm: goal.rhythm, dailyAction: goal.dailyAction ?? '', weeklyAction: goal.weeklyAction ?? '', monthlyAction: goal.monthlyAction ?? '' }
      : { title: '', category: 'personal', deadline: '', description: '', rhythm: 'daily', dailyAction: '', weeklyAction: '', monthlyAction: '' },
  })

  const rhythm = watch('rhythm')
  const category = watch('category')

  function addMilestone() {
    if (!mText.trim()) return
    setMilestones((ms) => [...ms, { id: uid(), text: mText.trim(), done: false }])
    setMText('')
  }

  function removeMilestone(id) {
    setMilestones((ms) => ms.filter((m) => m.id !== id))
  }

  function onSubmit(data) {
    if (isEditing) {
      updateGoal(goal.id, { ...data, milestones })
    } else {
      addGoal({ ...data, milestones })
    }
    reset()
    setMilestones([])
    onClose()
  }

  function handleClose() {
    reset()
    setMilestones([])
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} maxWidth={520}>
      <ModalHeader title={isEditing ? 'Edit Goal' : 'New Goal'} onClose={handleClose} />

      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Goal Title"
          placeholder="e.g. Run a marathon"
          error={errors.title?.message}
          {...register('title', { required: 'Title is required' })}
        />

        <Input
          label="Deadline"
          type="date"
          error={errors.deadline?.message}
          {...register('deadline', { required: 'Deadline is required' })}
        />

        {/* Category */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: '#555', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 7 }}>Category</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {CATEGORIES.map((cat) => (
              <label key={cat.id} style={{ cursor: 'pointer' }}>
                <input type="radio" value={cat.id} {...register('category')} style={{ display: 'none' }} />
                <span style={{
                  display: 'inline-block', padding: '5px 11px', fontSize: 11,
                  border: category === cat.id ? `1px solid ${cat.color}` : '1px solid #222',
                  background: category === cat.id ? `${cat.color}22` : 'transparent',
                  color: category === cat.id ? cat.color : '#555',
                  transition: 'all 0.15s',
                }}>
                  {cat.icon} {cat.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Rhythm */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: '#555', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 7 }}>Tracking Rhythm</div>
          <div style={{ display: 'flex', gap: 7 }}>
            {RHYTHMS.map((r) => (
              <label key={r.id} style={{ flex: 1, cursor: 'pointer' }}>
                <input type="radio" value={r.id} {...register('rhythm')} style={{ display: 'none' }} />
                <span style={{
                  display: 'block', padding: '8px 6px', fontSize: 11, textAlign: 'center',
                  border: rhythm === r.id ? '1px solid #C9A84C' : '1px solid #222',
                  background: rhythm === r.id ? '#C9A84C22' : 'transparent',
                  color: rhythm === r.id ? '#C9A84C' : '#555',
                  transition: 'all 0.15s',
                }}>
                  <div style={{ fontWeight: 600, letterSpacing: 1 }}>{r.label}</div>
                  <div style={{ fontSize: 9, marginTop: 2, opacity: 0.7 }}>{r.desc}</div>
                </span>
              </label>
            ))}
          </div>
        </div>

        {rhythm === 'daily' && (
          <Input label="Daily Action" placeholder="What will you do each day?" {...register('dailyAction')} />
        )}
        {rhythm === 'weekly' && (
          <Input label="Weekly Check-in" placeholder="What will you review each week?" {...register('weeklyAction')} />
        )}
        {rhythm === 'monthly' && (
          <Input label="Monthly Review" placeholder="What will you track each month?" {...register('monthlyAction')} />
        )}

        <Textarea label="Description (optional)" placeholder="Why does this matter to you?" {...register('description')} />

        {/* Milestones */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 10, color: '#555', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 7 }}>Milestones</div>
          <div style={{ display: 'flex', gap: 7, marginBottom: 8 }}>
            <input
              type="text"
              placeholder="Add milestone..."
              value={mText}
              onChange={(e) => setMText(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addMilestone() } }}
              style={{
                flex: 1, background: '#08080F', border: '1px solid #222230', color: '#E8E4DC',
                padding: '8px 12px', fontSize: 13, fontFamily: 'inherit', outline: 'none',
              }}
            />
            <Button type="button" variant="ghost" onClick={addMilestone} style={{ fontSize: 16, padding: '8px 14px' }}>+</Button>
          </div>
          {milestones.map((m) => (
            <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', border: '1px solid #1a1a26', marginBottom: 5 }}>
              <div style={{ width: 5, height: 5, background: '#C9A84C', borderRadius: '50%' }} />
              <span style={{ flex: 1, fontSize: 13, color: '#B0ABA3' }}>{m.text}</span>
              <button onClick={() => removeMilestone(m.id)} type="button"
                style={{ background: 'none', border: 'none', color: '#444', cursor: 'pointer', fontSize: 14 }}>✕</button>
            </div>
          ))}
        </div>

        <Button type="submit" style={{ width: '100%', padding: '12px' }}>{isEditing ? 'Update Goal' : 'Save Goal'}</Button>
      </form>
    </Modal>
  )
}
