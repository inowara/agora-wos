export type CardStatus = 'known' | 'review'

export interface ActivityDay {
  lessons: number
  cards: number
}

export interface CardReview {
  due: string
  interval: number
  reps: number
}

export interface ProgressState {
  version: 1
  completedLessons: string[]
  cardStatus: Record<string, CardStatus>
  schedule: Record<string, CardReview>
  lastLessonId: string | null
  activity: Record<string, ActivityDay>
  sessions: number
}

export const STORAGE_KEY = 'agora-wos-progress-v1'

export const REVIEW_INTERVALS = [3, 7, 14, 30, 60] as const

export const emptyProgress: ProgressState = {
  version: 1,
  completedLessons: [],
  cardStatus: {},
  schedule: {},
  lastLessonId: null,
  activity: {},
  sessions: 0,
}

export function dateKey(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function shiftDate(date: Date, days: number): Date {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

export function loadProgress(raw: string | null): ProgressState {
  if (!raw) return emptyProgress
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return emptyProgress
    const data = parsed as Partial<ProgressState>
    const completedLessons = Array.isArray(data.completedLessons)
      ? Array.from(new Set(data.completedLessons.filter((id): id is string => typeof id === 'string')))
      : []
    const cardStatus: Record<string, CardStatus> = {}
    if (data.cardStatus && typeof data.cardStatus === 'object') {
      for (const [id, status] of Object.entries(data.cardStatus)) {
        if (status === 'known' || status === 'review') cardStatus[id] = status
      }
    }
    const schedule: Record<string, CardReview> = {}
    if (data.schedule && typeof data.schedule === 'object') {
      for (const [id, value] of Object.entries(data.schedule)) {
        if (!value || typeof value !== 'object') continue
        const entry = value as Partial<CardReview>
        if (typeof entry.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.due)) continue
        schedule[id] = {
          due: entry.due,
          interval: typeof entry.interval === 'number' && entry.interval > 0 ? Math.round(entry.interval) : 1,
          reps: typeof entry.reps === 'number' && entry.reps > 0 ? Math.round(entry.reps) : 0,
        }
      }
    }
    const activity: Record<string, ActivityDay> = {}
    if (data.activity && typeof data.activity === 'object') {
      for (const [day, value] of Object.entries(data.activity)) {
        if (!value || typeof value !== 'object') continue
        const entry = value as Partial<ActivityDay>
        activity[day] = {
          lessons: typeof entry.lessons === 'number' && entry.lessons > 0 ? entry.lessons : 0,
          cards: typeof entry.cards === 'number' && entry.cards > 0 ? entry.cards : 0,
        }
      }
    }
    return {
      version: 1,
      completedLessons,
      cardStatus,
      schedule,
      lastLessonId: typeof data.lastLessonId === 'string' ? data.lastLessonId : null,
      activity,
      sessions: typeof data.sessions === 'number' && data.sessions > 0 ? data.sessions : 0,
    }
  } catch {
    return emptyProgress
  }
}

export function nextKnownInterval(previous: CardReview | undefined): number {
  const reps = (previous?.reps ?? 0) + 1
  return REVIEW_INTERVALS[Math.min(reps - 1, REVIEW_INTERVALS.length - 1)]
}

export function scheduleCardReview(previous: CardReview | undefined, result: CardStatus, today: Date = new Date()): CardReview {
  if (result === 'review') {
    return { due: dateKey(today), interval: 1, reps: 0 }
  }
  const reps = (previous?.reps ?? 0) + 1
  const interval = REVIEW_INTERVALS[Math.min(reps - 1, REVIEW_INTERVALS.length - 1)]
  return { due: dateKey(shiftDate(today, interval)), interval, reps }
}

export function isCardDue(status: CardStatus | undefined, review: CardReview | undefined, todayKey: string): boolean {
  if (status === 'review') return true
  if (status === 'known' && review) return review.due <= todayKey
  return false
}

export function calculateStreak(activity: Record<string, ActivityDay>, today: Date = new Date()): number {
  const hasActivity = (date: Date) => {
    const entry = activity[dateKey(date)]
    return Boolean(entry && (entry.lessons > 0 || entry.cards > 0))
  }
  let cursor = new Date(today)
  if (!hasActivity(cursor)) {
    cursor = shiftDate(cursor, -1)
    if (!hasActivity(cursor)) return 0
  }
  let streak = 0
  while (hasActivity(cursor)) {
    streak += 1
    cursor = shiftDate(cursor, -1)
  }
  return streak
}

export function nextIncompleteLesson(allLessonIds: string[], completedLessons: string[]): string | null {
  const done = new Set(completedLessons)
  return allLessonIds.find((id) => !done.has(id)) ?? null
}

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function pluralize(count: number, one: string, few: string, many: string): string {
  const mod10 = count % 10
  const mod100 = count % 100
  if (count === 1) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}