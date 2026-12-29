import { describe, expect, it } from 'vitest'
import { allLessons, flashcards, getLessonCards, lessonById, sections, totalLessons } from './index'
import { calculateStreak, isCardDue, loadProgress, nextIncompleteLesson, nextKnownInterval, scheduleCardReview, shuffle } from '../lib/progress'

const expectedCounts = [4, 4, 12, 4, 7, 7, 10, 10, 8, 5, 23, 6, 11, 6, 11]
const romanIds = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV']

describe('curriculum', () => {
  it('keeps the Dz.U. order and lesson counts', () => {
    expect(sections.map((section) => section.id)).toEqual(romanIds)
    expect(sections.map((section) => section.lessons.length)).toEqual(expectedCounts)
    expect(sections.reduce((sum, section) => sum + section.lessons.length, 0)).toBe(128)
    expect(totalLessons).toBe(128)
  })

  it('numbers lessons in the official order', () => {
    let global = 0
    for (const section of sections) {
      section.lessons.forEach((lesson, index) => {
        global += 1
        expect(lesson.id).toBe(`${section.id}-${index + 1}`)
        expect(lesson.number).toBe(index + 1)
        expect(lesson.sectionOrder).toBe(index + 1)
        expect(lesson.order).toBe(global)
        expect(lesson.sectionId).toBe(section.id)
      })
    }
  })

  it('has substantial content for every lesson', () => {
    for (const lesson of allLessons) {
      expect(lesson.official.length, lesson.id).toBeGreaterThan(8)
      expect(/[;.]$/.test(lesson.official), `${lesson.id} official should end with ; or .`).toBe(true)
      expect(lesson.lead.length, lesson.id).toBeGreaterThan(40)
      const words = lesson.content.replace(/[#>*|`\-]/g, ' ').split(/\s+/).filter(Boolean).length
      expect(words, `${lesson.id} has too little content`).toBeGreaterThanOrEqual(120)
      expect(lesson.check.question.length, lesson.id).toBeGreaterThan(10)
      expect(lesson.check.answer.length, lesson.id).toBeGreaterThan(15)
      expect(lesson.content, lesson.id).toContain('## ')
      expect(lesson.content, lesson.id).not.toMatch(/\bTODO\b|\bplaceholder\b|\blorem\b|\bXXX\b/i)
    }
  })

  it('contains no duplicated lesson ids', () => {
    expect(new Set(allLessons.map((lesson) => lesson.id)).size).toBe(allLessons.length)
    expect(lessonById.size).toBe(allLessons.length)
  })
})

describe('flashcards', () => {
  it('has unique ids and valid references', () => {
    expect(new Set(flashcards.map((card) => card.id)).size).toBe(flashcards.length)
    expect(flashcards.length).toBeGreaterThanOrEqual(200)
    for (const card of flashcards) {
      const lesson = lessonById.get(card.lessonId)
      expect(lesson, `${card.id} references unknown lesson ${card.lessonId}`).toBeDefined()
      expect(card.sectionId).toBe(lesson?.sectionId)
      expect(card.term.length).toBeGreaterThan(1)
      expect(card.definition.length).toBeGreaterThan(25)
      expect(card.definition).not.toBe(card.term)
    }
  })

  it('covers every lesson with at least one card', () => {
    const missing = allLessons.filter((lesson) => getLessonCards(lesson.id).length === 0).map((lesson) => lesson.id)
    expect(missing).toEqual([])
  })
})

describe('progress helpers', () => {
  it('computes a streak through today or yesterday', () => {
    const activity = {
      '2026-12-26': { lessons: 1, cards: 0 },
      '2026-12-27': { lessons: 0, cards: 3 },
      '2026-12-28': { lessons: 1, cards: 2 },
      '2026-12-29': { lessons: 0, cards: 4 },
    }
    expect(calculateStreak(activity, new Date(2026, 11, 29))).toBe(4)
    expect(calculateStreak(activity, new Date(2026, 11, 30))).toBe(4)
    expect(calculateStreak(activity, new Date(2027, 0, 2))).toBe(0)
  })

  it('finds the next incomplete lesson in order', () => {
    const ids = ['I-1', 'I-2', 'I-3']
    expect(nextIncompleteLesson(ids, [])).toBe('I-1')
    expect(nextIncompleteLesson(ids, ['I-1'])).toBe('I-2')
    expect(nextIncompleteLesson(ids, ids)).toBeNull()
  })

  it('loads corrupted progress safely and cleans unknown values', () => {
    expect(loadProgress('not json').completedLessons).toEqual([])
    const loaded = loadProgress(JSON.stringify({ completedLessons: ['I-1', 'I-1', 7], cardStatus: { a: 'known', b: 'weird' }, lastLessonId: 'I-1', activity: { '2026-12-29': { lessons: 2, cards: -1 } } }))
    expect(loaded.completedLessons).toEqual(['I-1'])
    expect(loaded.cardStatus).toEqual({ a: 'known' })
    expect(loaded.lastLessonId).toBe('I-1')
    expect(loaded.activity['2026-12-29']).toEqual({ lessons: 2, cards: 0 })
  })

  it('schedules known cards with expanding intervals and resets after review', () => {
    const day = new Date(2026, 11, 29)
    const first = scheduleCardReview(undefined, 'known', day)
    expect(first).toEqual({ due: '2027-01-01', interval: 3, reps: 1 })
    const second = scheduleCardReview(first, 'known', day)
    expect(second.interval).toBe(7)
    expect(second.reps).toBe(2)
    expect(nextKnownInterval(second)).toBe(14)
    const lapsed = scheduleCardReview(second, 'review', day)
    expect(lapsed).toEqual({ due: '2026-12-29', interval: 1, reps: 0 })
    expect(scheduleCardReview(lapsed, 'known', day).interval).toBe(3)
  })

  it('treats review cards and due known cards as due', () => {
    const review = { due: '2026-12-29', interval: 3, reps: 1 }
    expect(isCardDue('review', undefined, '2026-12-29')).toBe(true)
    expect(isCardDue('known', review, '2026-12-29')).toBe(true)
    expect(isCardDue('known', review, '2026-12-28')).toBe(false)
    expect(isCardDue('known', undefined, '2026-12-29')).toBe(false)
    expect(isCardDue(undefined, review, '2026-12-29')).toBe(false)
  })

  it('drops malformed schedule entries while loading progress', () => {
    const loaded = loadProgress(
      JSON.stringify({
        cardStatus: { a: 'known' },
        schedule: { a: { due: '2027-01-01', interval: 3, reps: 1 }, b: { due: 'tomorrow' }, c: 'x' },
      }),
    )
    expect(loaded.schedule).toEqual({ a: { due: '2027-01-01', interval: 3, reps: 1 } })
    expect(loadProgress(null).schedule).toEqual({})
  })

  it('shuffles deterministically with an injected random generator', () => {
    const input = [1, 2, 3, 4]
    const result = shuffle(input, () => 0)
    expect(result).toEqual([2, 3, 4, 1])
    expect(input).toEqual([1, 2, 3, 4])
  })
})