import { STORAGE_KEY } from '@/utils/constants'

/**
 * Storage service — abstraction over localStorage.
 * Swap this out for Supabase/API later without touching components.
 */

export const storageService = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch (err) {
      console.error('[Storage] Failed to load:', err)
      return null
    }
  },

  save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      return true
    } catch (err) {
      console.error('[Storage] Failed to save:', err)
      return false
    }
  },

  clear() {
    try {
      localStorage.removeItem(STORAGE_KEY)
      return true
    } catch (err) {
      console.error('[Storage] Failed to clear:', err)
      return false
    }
  },
}
