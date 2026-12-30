import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  ZADANIA_META,
  ZADANIA_SECTIONS,
  ZADANIA_STORAGE_KEY,
  emptyZadaniaProgress,
  loadZadaniaProgress,
  loadZadaniaSection,
  saveZadaniaProgress,
  zadanieHtmlToText,
} from './zadania'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('zadania — metadane bazy CKE', () => {
  it('ma 14 działów i 1493 zadania', () => {
    expect(ZADANIA_SECTIONS).toHaveLength(14)
    expect(ZADANIA_META.total).toBe(1493)
    expect(ZADANIA_SECTIONS.reduce((sum, section) => sum + section.count, 0)).toBe(1493)
  })

  it('zachowuje kolejność i liczbę zadań działów z conamature.pl', () => {
    expect(ZADANIA_SECTIONS.map((section) => section.slug)).toEqual([
      'dobro-wspolne',
      'spolecznosci-i-wspolnoty',
      'spoleczenstwa-i-socjalizacja',
      'roznice-spoleczne',
      'spoleczenstwo-obywatelskie',
      'migracje-i-demografia',
      'polityka-i-kultura-polityczna',
      'komunikowanie-spoleczne',
      'prawo',
      'ustroj-iii-rp',
      'formy-ustroju-panstw',
      'wychodzenie-z-komunizmu',
      'polityka-zagraniczna-polski',
      'swiat-po-1989',
    ])
    expect(ZADANIA_SECTIONS.map((section) => section.count)).toEqual([4, 125, 111, 85, 57, 26, 131, 22, 225, 312, 140, 24, 35, 196])
    expect(ZADANIA_SECTIONS.map((section) => section.roman)).toEqual([
      'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV',
    ])
    for (const section of ZADANIA_SECTIONS) {
      expect(section.title.length).toBeGreaterThan(2)
      expect(section.lead).toContain(String(section.count))
      expect(section.years).toHaveLength(2)
      expect(section.years[0]).toBeLessThanOrEqual(section.years[1])
    }
  })

  it('typy zadań sumują się do liczby zadań w dziale i w całej bazie', () => {
    expect(ZADANIA_META.typeTotals).toEqual({ otwarte: 1173, zamkniete: 304, mieszane: 16 })
    expect(ZADANIA_META.typeTotals.otwarte + ZADANIA_META.typeTotals.zamkniete + ZADANIA_META.typeTotals.mieszane).toBe(1493)
    for (const section of ZADANIA_SECTIONS) {
      const { otwarte, zamkniete, mieszane } = section.typeCounts
      expect(otwarte + zamkniete + mieszane).toBe(section.count)
      expect(otwarte).toBeGreaterThanOrEqual(0)
    }
    const sum = (key: 'otwarte' | 'zamkniete' | 'mieszane') =>
      ZADANIA_SECTIONS.reduce((total, section) => total + section.typeCounts[key], 0)
    expect(sum('otwarte')).toBe(ZADANIA_META.typeTotals.otwarte)
    expect(sum('zamkniete')).toBe(ZADANIA_META.typeTotals.zamkniete)
    expect(sum('mieszane')).toBe(ZADANIA_META.typeTotals.mieszane)
  })

  it('odrzuca nieznany dział przy ładowaniu', async () => {
    await expect(loadZadaniaSection('nie-ma-takiego-dzialu')).rejects.toThrow(/Nieznany dział/)
  })
})

describe('zadania — pomocnicze', () => {
  it('zamienia HTML zadania na czysty tekst do wyszukiwania', () => {
    const text = zadanieHtmlToText('<div class="ctx"><span>Informacja</span><p>Rzeczpospolita&nbsp;Polska &amp; obywatele &#8211; art. 1.</p></div>')
    expect(text).toBe('Informacja Rzeczpospolita Polska & obywatele – art. 1.')
    expect(zadanieHtmlToText('<p>a</p>\n<p>b</p>')).toBe('a b')
  })
})

describe('zadania — postęp (localStorage)', () => {
  it('zwraca pusty postęp, gdy nic nie zapisano lub dane są uszkodzone', () => {
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined })
    expect(loadZadaniaProgress()).toEqual(emptyZadaniaProgress())
    vi.stubGlobal('localStorage', { getItem: () => '{nie-json', setItem: () => undefined })
    expect(loadZadaniaProgress()).toEqual(emptyZadaniaProgress())
  })

  it('sanitizuje zapisany postęp i ignoruje stare pole answers', () => {
    const stored = JSON.stringify({
      done: ['wos-1', 'wos-1', 42, 'wos-2'],
      answers: { 'wos-1': 'stara odpowiedź' },
      sections: { 'wos-1': 'prawo', 'wos-2': 7, 'wos-3': 'ustroj-iii-rp' },
    })
    const setItem = vi.fn()
    vi.stubGlobal('localStorage', { getItem: (key: string) => (key === ZADANIA_STORAGE_KEY ? stored : null), setItem })
    const progress = loadZadaniaProgress()
    expect(progress).toEqual({ done: ['wos-1', 'wos-2'], sections: { 'wos-1': 'prawo', 'wos-3': 'ustroj-iii-rp' } })
    expect('answers' in progress).toBe(false)

    saveZadaniaProgress({ done: ['wos-9'], sections: { 'wos-9': 'prawo' } })
    expect(setItem).toHaveBeenCalledWith(ZADANIA_STORAGE_KEY, JSON.stringify({ done: ['wos-9'], sections: { 'wos-9': 'prawo' } }))
  })
})
