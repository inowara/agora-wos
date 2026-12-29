import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  calculateStreak,
  dateKey,
  emptyProgress,
  isCardDue,
  loadProgress,
  scheduleCardReview,
  STORAGE_KEY,
  type CardStatus,
  type ProgressState,
} from '../lib/progress'

interface ProgressContextValue {
  state: ProgressState
  completedSet: Set<string>
  dueCardIds: Set<string>
  isCompleted: (lessonId: string) => boolean
  toggleLesson: (lessonId: string) => void
  setLessonCompleted: (lessonId: string, completed: boolean) => void
  recordCard: (cardId: string, status: CardStatus) => void
  recordSession: () => void
  setLastLesson: (lessonId: string) => void
  resetProgress: () => void
  streak: number
  today: { lessons: number; cards: number }
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

function readInitialState(): ProgressState {
  if (typeof window === 'undefined') return emptyProgress
  try {
    return loadProgress(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return emptyProgress
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(readInitialState)
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage can be unavailable in private mode; the session still works in memory.
    }
  }, [state])

  const completedSet = useMemo(() => new Set(state.completedLessons), [state.completedLessons])

  const isCompleted = useCallback((lessonId: string) => completedSet.has(lessonId), [completedSet])

  const setLessonCompleted = useCallback((lessonId: string, completed: boolean) => {
    setState((prev) => {
      const already = prev.completedLessons.includes(lessonId)
      if (already === completed) return prev
      const key = dateKey()
      const day = prev.activity[key] ?? { lessons: 0, cards: 0 }
      return {
        ...prev,
        completedLessons: completed
          ? [...prev.completedLessons, lessonId]
          : prev.completedLessons.filter((id) => id !== lessonId),
        activity: completed ? { ...prev.activity, [key]: { ...day, lessons: day.lessons + 1 } } : prev.activity,
      }
    })
  }, [])

  const toggleLesson = useCallback((lessonId: string) => {
    setState((prev) => {
      const already = prev.completedLessons.includes(lessonId)
      const key = dateKey()
      const day = prev.activity[key] ?? { lessons: 0, cards: 0 }
      return {
        ...prev,
        completedLessons: already
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
        activity: already ? prev.activity : { ...prev.activity, [key]: { ...day, lessons: day.lessons + 1 } },
      }
    })
  }, [])

  const recordCard = useCallback((cardId: string, status: CardStatus) => {
    setState((prev) => {
      const key = dateKey()
      const day = prev.activity[key] ?? { lessons: 0, cards: 0 }
      return {
        ...prev,
        cardStatus: { ...prev.cardStatus, [cardId]: status },
        schedule: { ...prev.schedule, [cardId]: scheduleCardReview(prev.schedule[cardId], status) },
        activity: { ...prev.activity, [key]: { ...day, cards: day.cards + 1 } },
      }
    })
  }, [])

  const recordSession = useCallback(() => {
    setState((prev) => ({ ...prev, sessions: prev.sessions + 1 }))
  }, [])

  const setLastLesson = useCallback((lessonId: string) => {
    setState((prev) => (prev.lastLessonId === lessonId ? prev : { ...prev, lastLessonId: lessonId }))
  }, [])

  const resetProgress = useCallback(() => {
    setState({ ...emptyProgress, completedLessons: [], cardStatus: {}, schedule: {}, activity: {} })
  }, [])

  const dueCardIds = useMemo(() => {
    const todayKey = dateKey()
    const ids = new Set<string>()
    for (const [id, status] of Object.entries(state.cardStatus)) {
      if (isCardDue(status, state.schedule[id], todayKey)) ids.add(id)
    }
    return ids
  }, [state.cardStatus, state.schedule])

  const streak = useMemo(() => calculateStreak(state.activity), [state.activity])
  const today = state.activity[dateKey()] ?? { lessons: 0, cards: 0 }

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      completedSet,
      dueCardIds,
      isCompleted,
      toggleLesson,
      setLessonCompleted,
      recordCard,
      recordSession,
      setLastLesson,
      resetProgress,
      streak,
      today,
    }),
    [state, completedSet, dueCardIds, isCompleted, toggleLesson, setLessonCompleted, recordCard, recordSession, setLastLesson, resetProgress, streak, today],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress must be used inside ProgressProvider')
  return context
}