import { sectionMeta } from './sections-meta'
import { cards1to5 } from './cards-01-05'
import { section1 } from './sections/s01-czlowiek'
import { section2 } from './sections/s02-dobro-wspolne'
import { section3 } from './sections/s03-spolecznosci'
import { section4 } from './sections/s04-spoleczenstwa'
import { section5 } from './sections/s05-rozne'
import { section6, cards6 } from './sections/s06-spoleczenstwo-obywatelskie'
import { section7, cards7 } from './sections/s07-migracje'
import { section8, cards8 } from './sections/s08-polityka'
import { section9, cards9 } from './sections/s09-komunikowanie'
import { section10, cards10 } from './sections/s10-prawo'
import { section11, cards11 } from './sections/s11-ustroj'
import { section12, cards12 } from './sections/s12-formy-ustroju'
import { section13, cards13 } from './sections/s13-komunizm'
import { section14, cards14 } from './sections/s14-polityka-zagraniczna'
import { section15, cards15 } from './sections/s15-swiat'
import type { Flashcard, Lesson, RawLesson, Section, SectionId } from './types'

const rawBySection: Record<SectionId, RawLesson[]> = {
  I: section1,
  II: section2,
  III: section3,
  IV: section4,
  V: section5,
  VI: section6,
  VII: section7,
  VIII: section8,
  IX: section9,
  X: section10,
  XI: section11,
  XII: section12,
  XIII: section13,
  XIV: section14,
  XV: section15,
}

function countWords(text: string): number {
  return text
    .replace(/[#>*|`\-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
}

function estimateMinutes(lesson: RawLesson): number {
  const words = countWords(`${lesson.lead} ${lesson.content} ${lesson.check.question} ${lesson.check.answer}`)
  return Math.max(4, Math.min(12, Math.round(words / 60)))
}

let globalOrder = 0

export const sections: Section[] = sectionMeta.map((meta) => {
  const raw = rawBySection[meta.id]
  const lessons: Lesson[] = raw.map((lesson, index) => {
    globalOrder += 1
    return {
      ...lesson,
      order: globalOrder,
      sectionOrder: index + 1,
      minutes: estimateMinutes(lesson),
    }
  })
  return { ...meta, lessons }
})

export const allLessons: Lesson[] = sections.flatMap((section) => section.lessons)

export const totalLessons = allLessons.length

export const lessonById = new Map<string, Lesson>(allLessons.map((lesson) => [lesson.id, lesson]))

export const sectionById = new Map<SectionId, Section>(sections.map((section) => [section.id, section]))

export const flashcards: Flashcard[] = [
  ...cards1to5,
  ...cards6,
  ...cards7,
  ...cards8,
  ...cards9,
  ...cards10,
  ...cards11,
  ...cards12,
  ...cards13,
  ...cards14,
  ...cards15,
]

export const cardById = new Map<string, Flashcard>(flashcards.map((card) => [card.id, card]))

export const cardsByLesson = new Map<string, Flashcard[]>()
export const cardsBySection = new Map<SectionId, Flashcard[]>()

for (const card of flashcards) {
  const lessonCards = cardsByLesson.get(card.lessonId) ?? []
  lessonCards.push(card)
  cardsByLesson.set(card.lessonId, lessonCards)

  const sectionCards = cardsBySection.get(card.sectionId) ?? []
  sectionCards.push(card)
  cardsBySection.set(card.sectionId, sectionCards)
}

export function getLessonCards(lessonId: string): Flashcard[] {
  return cardsByLesson.get(lessonId) ?? []
}

export function getSectionCards(sectionId: SectionId): Flashcard[] {
  return cardsBySection.get(sectionId) ?? []
}

export function getNeighbors(lessonId: string): { previous: Lesson | null; next: Lesson | null } {
  const lesson = lessonById.get(lessonId)
  if (!lesson) return { previous: null, next: null }
  return {
    previous: allLessons[lesson.order - 2] ?? null,
    next: allLessons[lesson.order] ?? null,
  }
}

export function sectionProgress(section: Section, completed: Set<string>): { done: number; total: number; percent: number } {
  const done = section.lessons.filter((lesson) => completed.has(lesson.id)).length
  const total = section.lessons.length
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 }
}