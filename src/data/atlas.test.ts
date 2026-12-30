import { describe, expect, it } from 'vitest'
import {
  ACCESSION_EVENTS,
  AUX_GMINA_COUNT,
  AUX_LANGUAGES,
  AUX_LANGUAGE_ORDER,
  AUX_POWIATY,
  AUX_POWIAT_BY_CODE,
  CURRENT_LEADERS,
  INSTITUTION_CITIES,
  MAP_ORDER,
  MINORITY_STYLES,
  MINORITY_THRESHOLD,
  ORG_MAPS,
  PEOPLE,
  POLISH_NAMES,
  RELIGION_CATHOLIC_CLASSES,
  RELIGION_MARKERS,
  auxLanguageCounts,
  catholicClass,
  religionPowiats,
} from './atlas'
import powiatyGeo from '../assets/atlas/powiaty-polska.json'

const powiatCodesInGeo = new Set(
  (powiatyGeo as { features: { properties: { JPT_KOD_JE: string } }[] }).features.map((item) => item.properties.JPT_KOD_JE),
)

describe('atlas — listy członkowskie', () => {
  it('ma poprawne liczby państw w organizacjach', () => {
    const expected = { ue: 27, nato: 32, obwe: 57, onz: 193, 'rb-onz': 15 } as const
    for (const [id, count] of Object.entries(expected)) {
      const org = ORG_MAPS[id as keyof typeof ORG_MAPS]
      expect(new Set(org.members).size, `${id}: unikalne klucze`).toBe(count)
      expect(org.members.length, `${id}: liczba wpisów`).toBe(count)
    }
  })

  it('każde państwo z listy ma polską nazwę (lub jest obsłużonym wyjątkiem Tuvalu)', () => {
    for (const org of Object.values(ORG_MAPS)) {
      for (const key of org.members) {
        expect(key === 'Tuvalu' || key in POLISH_NAMES, `${org.id}: ${key}`).toBe(true)
      }
    }
    expect(Object.keys(POLISH_NAMES).length).toBe(240)
  })

  it('Rada Bezpieczeństwa ma 5 stałych i 10 niestałych członków (2026)', () => {
    const org = ORG_MAPS['rb-onz']
    const groups = org.groups ?? []
    expect(groups.map((group) => group.keys.length)).toEqual([5, 5, 5])
    const all = groups.flatMap((group) => group.keys)
    expect(new Set(all).size).toBe(15)
    expect([...all].sort()).toEqual([...org.members].sort())
    expect(groups[0].keys).toEqual(['156', '250', '643', '826', '840'])
    expect(Object.keys(org.notes).length).toBeGreaterThanOrEqual(15)
  })

  it('Polska jest w każdej organizacji poza Radą Bezpieczeństwa', () => {
    expect(ORG_MAPS.ue.members).toContain('616')
    expect(ORG_MAPS.nato.members).toContain('616')
    expect(ORG_MAPS.obwe.members).toContain('616')
    expect(ORG_MAPS.onz.members).toContain('616')
    expect(ORG_MAPS['rb-onz'].members).not.toContain('616')
  })
})

describe('atlas — mapa wyznaniowa Polski (GUS NSP 2021)', () => {
  it('ma 380 powiatów zgodnych z granicami GeoJSON', () => {
    expect(religionPowiats).toHaveLength(380)
    expect(new Set(religionPowiats.map((powiat) => powiat.code)).size).toBe(380)
    for (const powiat of religionPowiats) {
      expect(powiatCodesInGeo.has(powiat.code), `kod ${powiat.code}`).toBe(true)
      expect(powiat.voiv.length).toBeGreaterThan(2)
      expect(powiat.catAns).toBeGreaterThanOrEqual(0)
      expect(powiat.catAns).toBeLessThanOrEqual(100)
      expect(powiat.catTot).toBeLessThanOrEqual(powiat.catAns + 0.01)
    }
  })

  it('odtwarza rozkład klas z mapy 4.4 publikacji GUS', () => {
    const counts = RELIGION_CATHOLIC_CLASSES.map(
      (item) => religionPowiats.filter((powiat) => catholicClass(powiat.catAns).id === item.id).length,
    )
    expect(counts).toEqual([149, 139, 73, 17, 1, 1])
    const min = Math.min(...religionPowiats.map((powiat) => powiat.catAns))
    const max = Math.max(...religionPowiats.map((powiat) => powiat.catAns))
    expect(min).toBeCloseTo(29.8, 1)
    expect(max).toBeCloseTo(98.55, 1)
    expect(religionPowiats.find((powiat) => powiat.code === '2005')?.name).toBe('hajnowski')
  })

  it('mniejszości mają znane kategorie i sensowne progi', () => {
    for (const powiat of religionPowiats) {
      if (powiat.min) {
        expect(powiat.min.k === 'inne' || powiat.min.k in MINORITY_STYLES, `${powiat.code}: ${powiat.min.k}`).toBe(true)
        expect(powiat.min.p).toBeGreaterThanOrEqual(0)
      }
      expect(powiat.top3.length).toBeLessThanOrEqual(3)
    }
    const significant = religionPowiats.filter(
      (powiat) => powiat.min && powiat.min.k in MINORITY_STYLES && powiat.min.p >= MINORITY_THRESHOLD,
    )
    expect(significant).toHaveLength(34)
    expect(significant.map((powiat) => powiat.code)).toEqual(expect.arrayContaining(['2005', '2003', '2403', '1021', '2819']))
  })

  it('ma 5 punktów na mapie mniejszości — wszystkie w granicach Polski', () => {
    expect(RELIGION_MARKERS).toHaveLength(5)
    for (const marker of RELIGION_MARKERS) {
      const [lon, lat] = marker.coords
      expect(lon).toBeGreaterThan(14)
      expect(lon).toBeLessThan(24.2)
      expect(lat).toBeGreaterThan(49)
      expect(lat).toBeLessThan(54.9)
    }
  })
})

describe('atlas — ludzie i instytucje', () => {
  it('ma 8 sylwetek z fotografiami i poprawnymi odnośnikami', () => {
    expect(Object.keys(PEOPLE)).toHaveLength(8)
    expect(CURRENT_LEADERS).toHaveLength(4)
    expect(CURRENT_LEADERS.map((person) => person.name)).toEqual([
      'Karol Nawrocki',
      'Donald Tusk',
      'Włodzimierz Czarzasty',
      'Małgorzata Kidawa-Błońska',
    ])
    for (const person of Object.values(PEOPLE)) {
      expect(person.photo.length).toBeGreaterThan(10)
      expect(person.photoSource).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
      expect(person.photoLicense.length).toBeGreaterThan(3)
      expect(person.facts.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('wydarzenia akcesyjne wskazują właściwe osoby', () => {
    const nato = ACCESSION_EVENTS.find((event) => event.id === 'nato')
    const eu = ACCESSION_EVENTS.find((event) => event.id === 'eu')
    expect(nato?.leaderIds).toEqual(['kwasniewski', 'buzek'])
    expect(eu?.leaderIds).toEqual(['kwasniewski', 'miller', 'belka'])
    for (const event of ACCESSION_EVENTS) {
      for (const id of event.leaderIds) expect(PEOPLE[id]).toBeDefined()
    }
  })

  it('mapa instytucji ma unikalne miasta, w tym Nowy Jork poza mapą', () => {
    const ids = INSTITUTION_CITIES.map((city) => city.id)
    expect(new Set(ids).size).toBe(ids.length)
    const onMap = INSTITUTION_CITIES.filter((city) => !city.offMap)
    const offMap = INSTITUTION_CITIES.filter((city) => city.offMap)
    expect(onMap).toHaveLength(10)
    expect(offMap.map((city) => city.id)).toEqual(['nowy-jork'])
    for (const city of onMap) {
      const [lon, lat] = city.coords
      expect(lon).toBeGreaterThanOrEqual(-6.5)
      expect(lon).toBeLessThanOrEqual(22.5)
      expect(lat).toBeGreaterThanOrEqual(40)
      expect(lat).toBeLessThanOrEqual(56.5)
      expect(city.institutions.length).toBeGreaterThanOrEqual(1)
    }
    for (const city of INSTITUTION_CITIES) {
      expect(city.institutions.some((item) => item.name.length > 2)).toBe(true)
    }
  })
})

describe('atlas — języki pomocnicze (Urzędowy Rejestr Gmin)', () => {
  it('ma 8 map z mapą języków pomocniczych', () => {
    expect(MAP_ORDER).toHaveLength(8)
    expect(MAP_ORDER).toContain('jezyki')
    expect(MAP_ORDER.indexOf('jezyki')).toBe(1)
  })

  it('ma 33 gminy w 13 powiatach i tylko 4 języki', () => {
    expect(AUX_POWIATY).toHaveLength(13)
    expect(AUX_GMINA_COUNT).toBe(33)
    expect([...AUX_LANGUAGE_ORDER].sort()).toEqual(['bialoruski', 'kaszubski', 'litewski', 'niemiecki'])
    expect(auxLanguageCounts()).toEqual({
      gminas: { bialoruski: 5, kaszubski: 5, litewski: 1, niemiecki: 22 },
      powiats: { bialoruski: 2, kaszubski: 3, litewski: 1, niemiecki: 7 },
    })
  })

  it('każdy powiat istnieje na mapie powiatów i ma jednolity język oraz poprawne daty wpisu', () => {
    const seenGminas = new Set<string>()
    for (const powiat of AUX_POWIATY) {
      expect(powiatCodesInGeo.has(powiat.code), `kod ${powiat.code}`).toBe(true)
      expect(AUX_POWIAT_BY_CODE.get(powiat.code)).toBe(powiat)
      expect(powiat.gminas.length).toBeGreaterThanOrEqual(1)
      const languages = new Set(powiat.gminas.map((gmina) => gmina.language))
      expect(languages.size).toBe(1)
      for (const gmina of powiat.gminas) {
        expect(AUX_LANGUAGES[gmina.language]).toBeDefined()
        const key = `${powiat.code}:${gmina.name}`
        expect(seenGminas.has(key), `duplikat ${key}`).toBe(false)
        seenGminas.add(key)
        expect(gmina.since).toMatch(/^20\d\d-\d\d-\d\d$/)
        expect(new Date(`${gmina.since}T00:00:00Z`).toString()).not.toBe('Invalid Date')
        expect(gmina.since <= '2021-04-16').toBe(true)
      }
    }
    expect(seenGminas.size).toBe(33)
  })

  it('przypisuje powiaty do właściwych województw i języków', () => {
    const byLang = (key: string) =>
      AUX_POWIATY.filter((powiat) => powiat.gminas[0].language === key)
        .map((powiat) => powiat.name)
        .sort((a, b) => a.localeCompare(b, 'pl'))
    expect(byLang('niemiecki')).toEqual([
      'kędzierzyńsko-kozielski', 'kluczborski', 'krapkowicki', 'oleski', 'opolski', 'prudnicki', 'strzelecki',
    ])
    expect(byLang('bialoruski')).toEqual(['bielski', 'hajnowski'])
    expect(byLang('kaszubski')).toEqual(['bytowski', 'kartuski', 'wejherowski'])
    expect(byLang('litewski')).toEqual(['sejneński'])
    expect(AUX_POWIATY.filter((powiat) => powiat.voiv === 'Opolskie')).toHaveLength(7)
    expect(AUX_POWIAT_BY_CODE.get('2005')?.gminas.map((gmina) => gmina.name)).toContain('Hajnówka (gmina miejska)')
    expect(AUX_POWIAT_BY_CODE.get('2009')?.gminas.map((gmina) => gmina.name)).toEqual(['Puńsk'])
    expect(AUX_POWIAT_BY_CODE.get('1609')?.gminas).toHaveLength(7)
  })
})
