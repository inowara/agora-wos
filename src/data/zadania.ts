// Dane zakładki „Zadania”: 1493 zadania CKE w 14 działach (układ jak na conamature.pl/wos/dzialy).
// Treści zadań są pobierane leniwie — każdy dział to osobny plik JSON ładowany przez fetch.
import metaRaw from './zadania/meta.json'
import dobroWspolneUrl from './zadania/dobro-wspolne.json?url'
import spolecznosciUrl from './zadania/spolecznosci-i-wspolnoty.json?url'
import spoleczenstwaUrl from './zadania/spoleczenstwa-i-socjalizacja.json?url'
import rozniceUrl from './zadania/roznice-spoleczne.json?url'
import obywatelskieUrl from './zadania/spoleczenstwo-obywatelskie.json?url'
import migracjeUrl from './zadania/migracje-i-demografia.json?url'
import politykaUrl from './zadania/polityka-i-kultura-polityczna.json?url'
import komunikowanieUrl from './zadania/komunikowanie-spoleczne.json?url'
import prawoUrl from './zadania/prawo.json?url'
import ustrojUrl from './zadania/ustroj-iii-rp.json?url'
import formyUrl from './zadania/formy-ustroju-panstw.json?url'
import komunizmUrl from './zadania/wychodzenie-z-komunizmu.json?url'
import zagranicznaUrl from './zadania/polityka-zagraniczna-polski.json?url'
import swiatUrl from './zadania/swiat-po-1989.json?url'

export type ZadanieType = 'otwarte' | 'zamkniete' | 'mieszane'

export interface ZadanieTypeCounts {
  otwarte: number
  zamkniete: number
  mieszane: number
}

export interface ZadanieSectionMeta {
  slug: string
  title: string
  roman: string
  lead: string
  count: number
  years: number[]
  typeCounts: ZadanieTypeCounts
}

export interface ZadanieSolution {
  steps: string[]
  answer: string
  scoring: string
  mistake: string
  extra?: { heading: string; html: string }[]
}

export interface ZadanieTask {
  id: string
  number: string
  exam: string
  examSlug: string
  examFull: string
  year: number | null
  points: number
  kind: string
  type: ZadanieType
  formula2015: boolean
  date: string
  excerpt: string
  url: string
  html: string
  solution: ZadanieSolution | null
}

export interface ZadanieSectionData {
  slug: string
  title: string
  tasks: ZadanieTask[]
}

interface ZadaniaMeta {
  source: string
  taskSource: string
  attribution: string
  generatedAt: string
  total: number
  typeTotals: ZadanieTypeCounts
  sections: ZadanieSectionMeta[]
}

export const ZADANIA_META = metaRaw as unknown as ZadaniaMeta
export const ZADANIA_SECTIONS: ZadanieSectionMeta[] = ZADANIA_META.sections

export const ZADANIA_TYPE_LABELS: Record<ZadanieType, string> = {
  otwarte: 'otwarte',
  zamkniete: 'zamknięte',
  mieszane: 'wybór z uzasadnieniem',
}

const SECTION_URLS: Record<string, string> = {
  'dobro-wspolne': dobroWspolneUrl,
  'spolecznosci-i-wspolnoty': spolecznosciUrl,
  'spoleczenstwa-i-socjalizacja': spoleczenstwaUrl,
  'roznice-spoleczne': rozniceUrl,
  'spoleczenstwo-obywatelskie': obywatelskieUrl,
  'migracje-i-demografia': migracjeUrl,
  'polityka-i-kultura-polityczna': politykaUrl,
  'komunikowanie-spoleczne': komunikowanieUrl,
  prawo: prawoUrl,
  'ustroj-iii-rp': ustrojUrl,
  'formy-ustroju-panstw': formyUrl,
  'wychodzenie-z-komunizmu': komunizmUrl,
  'polityka-zagraniczna-polski': zagranicznaUrl,
  'swiat-po-1989': swiatUrl,
}

const sectionCache = new Map<string, Promise<ZadanieSectionData>>()

export function loadZadaniaSection(slug: string): Promise<ZadanieSectionData> {
  const url = SECTION_URLS[slug]
  if (!url) return Promise.reject(new Error(`Nieznany dział: ${slug}`))
  let promise = sectionCache.get(slug)
  if (!promise) {
    promise = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Nie udało się pobrać zadań (HTTP ${response.status})`)
        return response.json() as Promise<ZadanieSectionData>
      })
      .catch((error) => {
        sectionCache.delete(slug)
        throw error
      })
    sectionCache.set(slug, promise)
  }
  return promise
}

/* ------------------------------------------------------------------ */
/*  Postęp: tylko oznaczenia „zrobione” (localStorage)                 */
/* ------------------------------------------------------------------ */

export const ZADANIA_STORAGE_KEY = 'agora-wos-zadania-v1'

export interface ZadaniaProgress {
  done: string[]
  /** id zadania → slug działu (żeby liczyć postęp działów bez wczytywania wszystkich plików) */
  sections: Record<string, string>
}

export function emptyZadaniaProgress(): ZadaniaProgress {
  return { done: [], sections: {} }
}

export function loadZadaniaProgress(): ZadaniaProgress {
  try {
    const raw = localStorage.getItem(ZADANIA_STORAGE_KEY)
    if (!raw) return emptyZadaniaProgress()
    const parsed = JSON.parse(raw) as { done?: unknown; sections?: unknown }
    const done = Array.isArray(parsed?.done) ? [...new Set(parsed.done.filter((item): item is string => typeof item === 'string'))] : []
    const sections: Record<string, string> = {}
    if (parsed?.sections && typeof parsed.sections === 'object' && !Array.isArray(parsed.sections)) {
      for (const [key, value] of Object.entries(parsed.sections as Record<string, unknown>)) {
        if (typeof value === 'string') sections[key] = value
      }
    }
    return { done, sections }
  } catch {
    return emptyZadaniaProgress()
  }
}

export function saveZadaniaProgress(progress: ZadaniaProgress): void {
  try {
    localStorage.setItem(ZADANIA_STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // brak miejsca lub prywatny tryb — postęp zostaje tylko w pamięci
  }
}

/* ------------------------------------------------------------------ */
/*  Pomocnicze                                                        */
/* ------------------------------------------------------------------ */

const ENTITIES: Record<string, string> = {
  nbsp: ' ',
  amp: '&',
  quot: '"',
  apos: "'",
  lt: '<',
  gt: '>',
  hellip: '…',
  ndash: '–',
  mdash: '—',
  bdquo: '„',
  ldquo: '“',
  rdquo: '”',
  laquo: '«',
  raquo: '»',
}

/** Zamienia HTML zadania na czysty tekst (do wyszukiwania). */
export function zadanieHtmlToText(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
      if (code[0] === '#') {
        const value = code[1] === 'x' || code[1] === 'X' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
        return Number.isFinite(value) ? String.fromCodePoint(value) : ' '
      }
      return ENTITIES[code.toLowerCase()] ?? match
    })
    .replace(/\s+/g, ' ')
    .trim()
}
