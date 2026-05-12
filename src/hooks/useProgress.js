import { useEffect, useState, useCallback } from 'react'

const KEY = 'bet-progress-v1'

// status: 'new' | 'review' | 'learned'
const loadProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(progress))
  }, [progress])

  const setStatus = useCallback((id, status) => {
    setProgress((p) => ({ ...p, [id]: status }))
  }, [])

  const reset = useCallback(() => setProgress({}), [])

  return { progress, setStatus, reset }
}

export const statusLabel = {
  new: 'Жаңа',
  review: 'Қайталау',
  learned: 'Білемін',
}

export const statusColor = {
  new: 'bg-slate-700 text-slate-200',
  review: 'bg-amber-500/20 text-amber-300 border border-amber-500/40',
  learned: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40',
}
