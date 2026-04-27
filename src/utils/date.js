export function getToday() {
  const d = new Date()
  d.setUTCHours(0, 0, 0, 0)
  return d
}

export function toDateKey(date) {
  return date.toISOString().slice(0, 10)
}

export function getTodayKey() {
  return toDateKey(getToday())
}

export function daysLeft(deadline) {
  const today = getToday()
  const d = new Date(deadline)
  d.setHours(0, 0, 0, 0)
  return Math.ceil((d - today) / 86400000)
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatShortDate(date) {
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' })
}

export function formatFullDate(date) {
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function getWeekDays(offsetWeeks = 0) {
  const today = getToday()
  const start = new Date(today)
  start.setDate(start.getDate() + offsetWeeks * 7)
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(d.getDate() + i)
    return { date: d, key: toDateKey(d), label: formatShortDate(d) }
  })
}
