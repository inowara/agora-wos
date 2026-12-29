export type SectionId =
  | 'I'
  | 'II'
  | 'III'
  | 'IV'
  | 'V'
  | 'VI'
  | 'VII'
  | 'VIII'
  | 'IX'
  | 'X'
  | 'XI'
  | 'XII'
  | 'XIII'
  | 'XIV'
  | 'XV'

export interface RawLesson {
  id: string
  sectionId: SectionId
  number: number
  title: string
  official: string
  lead: string
  content: string
  check: {
    question: string
    answer: string
  }
}

export interface Lesson extends RawLesson {
  order: number
  sectionOrder: number
  minutes: number
}

export interface SectionMeta {
  id: SectionId
  order: number
  title: string
  shortTitle: string
  description: string
  accent: string
  soft: string
  icon: string
}

export interface Section extends SectionMeta {
  lessons: Lesson[]
}

export interface Flashcard {
  id: string
  sectionId: SectionId
  lessonId: string
  term: string
  definition: string
}

export interface ActivityDay {
  lessons: number
  cards: number
}
