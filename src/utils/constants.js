export const CATEGORIES = [
  { id: 'personal', label: 'Personal', icon: '◯', color: '#C9A84C' },
  { id: 'finance', label: 'Finance', icon: '◈', color: '#4CAF7D' },
  { id: 'career', label: 'Career', icon: '◆', color: '#5B8DEF' },
  { id: 'health', label: 'Health', icon: '◉', color: '#EF6B6B' },
  { id: 'family', label: 'Family', icon: '◎', color: '#B87AE8' },
  { id: 'learning', label: 'Learning', icon: '◐', color: '#F0A05A' },
  { id: 'home', label: 'Home', icon: '⬡', color: '#5DC4C4' },
  { id: 'other', label: 'Other', icon: '◇', color: '#A0A0A0' },
]

export const RHYTHMS = [
  { id: 'daily', label: 'Daily', desc: 'Track every day' },
  { id: 'weekly', label: 'Weekly', desc: 'Check in each week' },
  { id: 'monthly', label: 'Monthly', desc: 'Review each month' },
]

export const VIEWS = ['Today', 'Goals', 'Schedule']

export const STORAGE_KEY = 'life_planner_v2'

export const SCHEDULE_LOOKAHEAD = {
  daily: 90,
  weekly: 12, // weeks
  monthly: 12, // months
}
