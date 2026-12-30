// Dane strony „Atlas”: mapy (wyznania, organizacje, instytucje), sylwetki polityków i źródła.
import karolNawrockiPhoto from '../assets/atlas/people/karol-nawrocki.jpg'
import donaldTuskPhoto from '../assets/atlas/people/donald-tusk.jpg'
import wlodzimierzCzarzastyPhoto from '../assets/atlas/people/wlodzimierz-czarzasty.jpg'
import malgorzataKidawaBlonskaPhoto from '../assets/atlas/people/malgorzata-kidawa-blonska.jpg'
import aleksanderKwasniewskiPhoto from '../assets/atlas/people/aleksander-kwasniewski.jpg'
import jerzyBuzekPhoto from '../assets/atlas/people/jerzy-buzek.jpg'
import leszekMillerPhoto from '../assets/atlas/people/leszek-miller.jpg'
import marekBelkaPhoto from '../assets/atlas/people/marek-belka.jpg'
import polishNames from './atlas-pl-names.json'
import religionRaw from './religion-powiaty.json'

export type AtlasMapId = 'wyznania' | 'jezyki' | 'ue' | 'nato' | 'obwe' | 'onz' | 'rb-onz' | 'instytucje'

export const MAP_ORDER: AtlasMapId[] = ['wyznania', 'jezyki', 'ue', 'nato', 'obwe', 'onz', 'rb-onz', 'instytucje']

/* ------------------------------------------------------------------ */
/*  Nazwy państw (świat-atlas → polskie nazwy)                        */
/* ------------------------------------------------------------------ */

export const POLISH_NAMES = polishNames as Record<string, string>

// Wyjątki dopasowane po nazwie z world-atlas (np. terytoria dzielące kod z państwem).
const POLISH_NAME_BY_TOPO_NAME: Record<string, string> = {
  'Ashmore and Cartier Is.': 'Wyspy Ashmore i Cartiera',
}

export function polishCountryName(key: string, topoName: string): string {
  return POLISH_NAME_BY_TOPO_NAME[topoName] ?? POLISH_NAMES[key] ?? topoName
}

/* ------------------------------------------------------------------ */
/*  Mapa wyznaniowa Polski — GUS, NSP 2021                            */
/* ------------------------------------------------------------------ */

export interface ReligionMinority {
  k: string
  n: string
  p: number
  lbl: string
  topP: number
}

export interface ReligionPowiat {
  code: string
  name: string
  voiv: string
  /** odsetek katolików obrządku łacińskiego wśród osób odpowiadających na pytanie o wyznanie */
  catAns: number
  /** odsetek katolików obrządku łacińskiego wśród ogółu ludności */
  catTot: number
  /** odsetek mieszkańców, którzy odpowiedzieli na pytanie o wyznanie */
  ans: number
  min: ReligionMinority | null
  top3: { label: string; pct: number; pctAnswer: number }[]
}

export const religionPowiats = religionRaw.powiats as ReligionPowiat[]

export const religionNational = {
  source: 'GUS, Narodowy Spis Powszechny Ludności i Mieszkań 2021 (dane ostateczne; stan na 31 marca 2021 r.)',
  total: 38_036_118,
  answeredPct: 79.43,
  believersPct: 72.57,
  catholicPct: 71.3,
  greekCatholicPct: 0.09,
  orthodoxPct: 0.4,
  protestantPct: 0.33,
  witnessesPct: 0.29,
  noReligionPct: 6.87,
  refusedPct: 20.53,
}

export interface ReligionClass {
  id: string
  label: string
  range: string
  color: string
  test: (value: number) => boolean
}

// Klasy zgodne z mapą 4.4 z publikacji GUS „Wyznania religijne w Polsce 2022–2024”.
export const RELIGION_CATHOLIC_CLASSES: ReligionClass[] = [
  { id: 'c1', label: '95% i więcej', range: '95,00–98,55%', color: '#7f2f1c', test: (v) => v >= 95 },
  { id: 'c2', label: '90–95%', range: '90,00–94,99%', color: '#a3452c', test: (v) => v >= 90 && v < 95 },
  { id: 'c3', label: '80–90%', range: '80,00–89,99%', color: '#c56a48', test: (v) => v >= 80 && v < 90 },
  { id: 'c4', label: '70–80%', range: '70,00–79,99%', color: '#dd9a78', test: (v) => v >= 70 && v < 80 },
  { id: 'c5', label: '30–70%', range: '30,00–69,99%', color: '#efc6ad', test: (v) => v >= 30 && v < 70 },
  { id: 'c6', label: 'poniżej 30%', range: '29,80–29,99%', color: '#f8e7da', test: (v) => v < 30 },
]

export function catholicClass(value: number): ReligionClass {
  return RELIGION_CATHOLIC_CLASSES.find((item) => item.test(value)) ?? RELIGION_CATHOLIC_CLASSES[RELIGION_CATHOLIC_CLASSES.length - 1]
}

export const RELIGION_NEUTRAL = '#e9e1d2'

export interface MinorityStyle {
  label: string
  color: string
  note: string
}

export const MINORITY_STYLES: Record<string, MinorityStyle> = {
  prawoslawie: {
    label: 'Prawosławie',
    color: '#6a4c93',
    note: 'Kościół Prawosławny — głównie w woj. podlaskim (Białystok, Hajnówka, Bielsk Podlaski, Siemiatycze).',
  },
  protestantyzm: {
    label: 'Protestantyzm',
    color: '#2f6a9c',
    note: 'Ewangelicy augsburscy (Śląsk Cieszyński, Mazury), zielonoświątkowcy, baptyści, adwentyści i inne wspólnoty.',
  },
  grekokatolicyzm: {
    label: 'Grekokatolicyzm',
    color: '#c98a1f',
    note: 'Kościół greckokatolicki — przede wszystkim Warmia i Mazury oraz Podkarpacie (Przemyśl).',
  },
  mariawityzm: {
    label: 'Mariawityzm',
    color: '#2f7f7a',
    note: 'Kościół Starokatolicki Mariawitów — okolice Płocka, powiat brzeziński i Łódź.',
  },
  polskokatolicyzm: {
    label: 'Polskokatolicyzm',
    color: '#b0527a',
    note: 'Kościół Polskokatolicki — rozproszone parafie, m.in. powiat olkuski.',
  },
  swiadkowie: {
    label: 'Świadkowie Jehowy',
    color: '#7a5c3e',
    note: 'Wspólnota obecna w całym kraju; największy odsetek w powiecie chełmskim.',
  },
}

/** Powiaty, w których największa mniejszość wyznaniowa ma co najmniej 1% mieszkańców. */
export const MINORITY_THRESHOLD = 1

export interface ReligionMarker {
  id: string
  place: string
  coords: [number, number]
  title: string
  text: string
}

export const RELIGION_MARKERS: ReligionMarker[] = [
  {
    id: 'bohoniki',
    place: 'Bohoniki i Kruszyniany',
    coords: [23.72, 53.27],
    title: 'Meczety Tatarów polskich',
    text: 'Zabytkowe meczety (XVIII–XIX w.) i cmentarze mizar w powiecie sokólskim — ślad osadnictwa Tatarów Wielkiego Księstwa Litewskiego.',
  },
  {
    id: 'grabarka',
    place: 'Święta Góra Grabarka',
    coords: [22.93, 52.42],
    title: 'Prawosławne sanktuarium',
    text: 'Najważniejsze miejsce pielgrzymkowe prawosławnych w Polsce, położone koło Siemiatycz w woj. podlaskim.',
  },
  {
    id: 'wisla',
    place: 'Wisła',
    coords: [18.86, 49.65],
    title: 'Ewangelicy na Śląsku Cieszyńskim',
    text: 'Śląsk Cieszyński (Wisła, Ustroń, Cieszyn) to największe skupisko luteran w Polsce — tu działa parafia ewangelicko-augsburska.',
  },
  {
    id: 'plock',
    place: 'Płock',
    coords: [19.7, 52.55],
    title: 'Mariawici',
    text: 'W Płocku znajduje się Świątynia Miłosierdzia i Miłości — sanktuarium Kościoła Starokatolickiego Mariawitów; wpływy mariawickie są też w okolicach Łodzi.',
  },
  {
    id: 'olsztyn',
    place: 'Olsztyn',
    coords: [20.48, 53.78],
    title: 'Grekokatolicy',
    text: 'Diecezja greckokatolicka ma siedzibę w Olsztynie; grekokatolicy mieszkają głównie na Warmii i Mazurach (przesiedlenia po 1947 r.).',
  },
]

/* ------------------------------------------------------------------ */
/*  Języki pomocnicze w gminach (Urzędowy Rejestr Gmin, MSWiA)        */
/* ------------------------------------------------------------------ */

export type AuxLanguageKey = 'bialoruski' | 'kaszubski' | 'litewski' | 'niemiecki'

export interface AuxLanguageInfo {
  key: AuxLanguageKey
  /** np. „Język białoruski” */
  name: string
  /** np. „białoruski” */
  adjective: string
  color: string
  note: string
}

export const AUX_LANGUAGES: Record<AuxLanguageKey, AuxLanguageInfo> = {
  niemiecki: {
    key: 'niemiecki',
    name: 'Język niemiecki',
    adjective: 'niemiecki',
    color: '#2d5f8b',
    note: 'mniejszość niemiecka — 7 powiatów woj. opolskiego',
  },
  bialoruski: {
    key: 'bialoruski',
    name: 'Język białoruski',
    adjective: 'białoruski',
    color: '#6a4c93',
    note: 'mniejszość białoruska — powiaty hajnowski i bielski (woj. podlaskie)',
  },
  kaszubski: {
    key: 'kaszubski',
    name: 'Język kaszubski',
    adjective: 'kaszubski',
    color: '#2f7f7a',
    note: 'język regionalny — powiaty kartuski, wejherowski i bytowski (woj. pomorskie)',
  },
  litewski: {
    key: 'litewski',
    name: 'Język litewski',
    adjective: 'litewski',
    color: '#b0527a',
    note: 'mniejszość litewska — gmina Puńsk w powiecie sejneńskim (woj. podlaskie)',
  },
}

export const AUX_LANGUAGE_ORDER: AuxLanguageKey[] = ['niemiecki', 'bialoruski', 'kaszubski', 'litewski']

export interface AuxGmina {
  name: string
  language: AuxLanguageKey
  /** data wpisu gminy do Urzędowego Rejestru Gmin (ISO) */
  since: string
}

export interface AuxPowiat {
  /** kod TERYT powiatu (zgodny z granicami powiatów w Atlasie) */
  code: string
  name: string
  voiv: string
  gminas: AuxGmina[]
}

// 33 gminy w 13 powiatach — Urzędowy Rejestr Gmin, w których jest używany język pomocniczy (MSWiA).
// Daty wpisu do rejestru przeliczone z arkusza gov.pl (stan na 16.04.2021); liczba gmin bez zmian na 22.05.2025 (CKE).
export const AUX_POWIATY: AuxPowiat[] = [
  {
    code: '2005',
    name: 'hajnowski',
    voiv: 'Podlaskie',
    gminas: [
      { name: 'Hajnówka (gmina miejska)', language: 'bialoruski', since: '2007-12-03' },
      { name: 'Narewka', language: 'bialoruski', since: '2009-06-16' },
      { name: 'Czyże', language: 'bialoruski', since: '2010-02-08' },
      { name: 'Hajnówka (gmina wiejska)', language: 'bialoruski', since: '2010-05-28' },
    ],
  },
  {
    code: '2003',
    name: 'bielski',
    voiv: 'Podlaskie',
    gminas: [{ name: 'Orla', language: 'bialoruski', since: '2009-05-07' }],
  },
  {
    code: '2009',
    name: 'sejneński',
    voiv: 'Podlaskie',
    gminas: [{ name: 'Puńsk', language: 'litewski', since: '2006-05-25' }],
  },
  {
    code: '2205',
    name: 'kartuski',
    voiv: 'Pomorskie',
    gminas: [
      { name: 'Sierakowice', language: 'kaszubski', since: '2007-10-23' },
      { name: 'Żukowo', language: 'kaszubski', since: '2013-07-17' },
    ],
  },
  {
    code: '2215',
    name: 'wejherowski',
    voiv: 'Pomorskie',
    gminas: [
      { name: 'Linia', language: 'kaszubski', since: '2012-04-23' },
      { name: 'Luzino', language: 'kaszubski', since: '2014-02-21' },
    ],
  },
  {
    code: '2201',
    name: 'bytowski',
    voiv: 'Pomorskie',
    gminas: [{ name: 'Parchowo', language: 'kaszubski', since: '2006-08-16' }],
  },
  {
    code: '1609',
    name: 'opolski',
    voiv: 'Opolskie',
    gminas: [
      { name: 'Chrząstowice', language: 'niemiecki', since: '2006-01-25' },
      { name: 'Prószków', language: 'niemiecki', since: '2006-07-11' },
      { name: 'Tarnów Opolski', language: 'niemiecki', since: '2007-02-15' },
      { name: 'Turawa', language: 'niemiecki', since: '2008-09-12' },
      { name: 'Dobrzeń Wielki', language: 'niemiecki', since: '2009-04-22' },
      { name: 'Murów', language: 'niemiecki', since: '2009-04-22' },
      { name: 'Komprachcice', language: 'niemiecki', since: '2009-06-04' },
    ],
  },
  {
    code: '1611',
    name: 'strzelecki',
    voiv: 'Opolskie',
    gminas: [
      { name: 'Izbicko', language: 'niemiecki', since: '2006-03-06' },
      { name: 'Leśnica', language: 'niemiecki', since: '2006-05-17' },
      { name: 'Jemielnica', language: 'niemiecki', since: '2006-08-28' },
      { name: 'Ujazd', language: 'niemiecki', since: '2006-08-28' },
      { name: 'Kolonowskie', language: 'niemiecki', since: '2006-09-22' },
    ],
  },
  {
    code: '1605',
    name: 'krapkowicki',
    voiv: 'Opolskie',
    gminas: [
      { name: 'Walce', language: 'niemiecki', since: '2006-03-04' },
      { name: 'Strzeleczki', language: 'niemiecki', since: '2006-05-17' },
    ],
  },
  {
    code: '1603',
    name: 'kędzierzyńsko-kozielski',
    voiv: 'Opolskie',
    gminas: [
      { name: 'Reńska Wieś', language: 'niemiecki', since: '2006-10-26' },
      { name: 'Bierawa', language: 'niemiecki', since: '2007-04-23' },
    ],
  },
  {
    code: '1610',
    name: 'prudnicki',
    voiv: 'Opolskie',
    gminas: [
      { name: 'Biała', language: 'niemiecki', since: '2006-03-06' },
      { name: 'Głogówek', language: 'niemiecki', since: '2009-04-22' },
    ],
  },
  {
    code: '1608',
    name: 'oleski',
    voiv: 'Opolskie',
    gminas: [
      { name: 'Radłów', language: 'niemiecki', since: '2006-01-25' },
      { name: 'Zębowice', language: 'niemiecki', since: '2007-10-23' },
      { name: 'Dobrodzień', language: 'niemiecki', since: '2009-05-13' },
    ],
  },
  {
    code: '1604',
    name: 'kluczborski',
    voiv: 'Opolskie',
    gminas: [{ name: 'Lasowice Wielkie', language: 'niemiecki', since: '2006-10-18' }],
  },
]

export const AUX_POWIAT_BY_CODE = new Map(AUX_POWIATY.map((powiat) => [powiat.code, powiat]))

export const AUX_GMINA_COUNT = AUX_POWIATY.reduce((sum, powiat) => sum + powiat.gminas.length, 0)

export function auxLanguageCounts(): { gminas: Record<AuxLanguageKey, number>; powiats: Record<AuxLanguageKey, number> } {
  const gminas: Record<AuxLanguageKey, number> = { bialoruski: 0, kaszubski: 0, litewski: 0, niemiecki: 0 }
  const powiats: Record<AuxLanguageKey, number> = { bialoruski: 0, kaszubski: 0, litewski: 0, niemiecki: 0 }
  for (const powiat of AUX_POWIATY) {
    for (const gmina of powiat.gminas) gminas[gmina.language] += 1
    powiats[powiat.gminas[0].language] += 1
  }
  return { gminas, powiats }
}

/* ------------------------------------------------------------------ */
/*  Organizacje międzynarodowe                                        */
/* ------------------------------------------------------------------ */

export interface OrgGroup {
  key: string
  label: string
  color: string
  keys: string[]
  hint: string
}

export interface OrgMap {
  id: Exclude<AtlasMapId, 'wyznania' | 'instytucje'>
  tab: string
  title: string
  stat: string
  statLabel: string
  view: 'europe' | 'world'
  accent: string
  accentDark: string
  description: string
  facts: string[]
  memberWord: string
  nonMemberWord: string
  members: string[]
  groups?: OrgGroup[]
  notes: Record<string, string>
  listNote?: string
}

export const NON_MEMBER_FILL = '#e6dfd0'
export const NON_MEMBER_ACTIVE_FILL = '#cfc6b4'

const EU_MEMBERS = [
  '040', '056', '100', '191', '196', '203', '208', '233', '246', '250', '276', '300', '348', '372',
  '380', '428', '440', '442', '470', '528', '616', '620', '642', '703', '705', '724', '752',
]

const NATO_MEMBERS = [
  '008', '056', '100', '124', '191', '203', '208', '233', '246', '250', '276', '300', '348', '352',
  '380', '428', '440', '442', '499', '528', '807', '578', '616', '620', '642', '703', '705', '724',
  '752', '792', '826', '840',
]

const OSCE_MEMBERS = [
  '008', '020', '051', '040', '031', '112', '056', '070', '100', '124', '191', '196', '203', '208',
  '233', '246', '250', '268', '276', '300', '336', '348', '352', '372', '380', '398', '417', '428',
  '438', '440', '442', '470', '498', '492', '496', '499', '528', '807', '578', '616', '620', '642',
  '643', '674', '688', '703', '705', '724', '752', '756', '762', '792', '795', '804', '826', '840',
  '860',
]

const UN_MEMBERS = [
  '004', '008', '012', '020', '024', '028', '032', '051', '036', '040', '031', '044', '048', '050',
  '052', '112', '056', '084', '204', '064', '068', '070', '072', '076', '096', '100', '854', '108',
  '132', '116', '120', '124', '140', '148', '152', '156', '170', '174', '178', '188', '384', '191',
  '192', '196', '203', '180', '208', '262', '212', '214', '218', '818', '222', '226', '232', '233',
  '748', '231', '242', '246', '250', '266', '270', '268', '276', '288', '300', '308', '320', '324',
  '624', '328', '332', '340', '348', '352', '356', '360', '364', '368', '372', '376', '380', '388',
  '392', '400', '398', '404', '296', '414', '417', '418', '428', '422', '426', '430', '434', '438',
  '440', '442', '450', '454', '458', '462', '466', '470', '584', '478', '480', '484', '583', '498',
  '492', '496', '499', '504', '508', '104', '516', '520', '524', '528', '554', '558', '562', '566',
  '408', '578', '512', '586', '585', '591', '598', '600', '604', '608', '616', '620', '634', '642',
  '643', '646', '659', '662', '670', '882', '674', '678', '682', '686', '688', '690', '694', '702',
  '703', '705', '090', '706', '710', '410', '728', '724', '144', '729', '740', '752', '756', '760',
  '762', '834', '764', '626', '768', '776', '780', '788', '792', '795', '800', '804', '784', '826',
  '840', '858', '860', '548', '862', '704', '887', '894', '716', '807', 'Tuvalu',
]

const UNSC_PERMANENT = ['156', '250', '643', '826', '840']
const UNSC_ELECTED_2026_2027 = ['048', '170', '180', '428', '430']
const UNSC_ELECTED_2025_2026 = ['208', '300', '586', '591', '706']
const UNSC_MEMBERS = [...UNSC_PERMANENT, ...UNSC_ELECTED_2026_2027, ...UNSC_ELECTED_2025_2026]

export const ORG_MAPS: Record<'ue' | 'nato' | 'obwe' | 'onz' | 'rb-onz', OrgMap> = {
  ue: {
    id: 'ue',
    tab: 'Unia Europejska',
    title: 'Unia Europejska',
    stat: '27 państw',
    statLabel: 'członkowskich od 1 lutego 2020 r. (po brexicie)',
    view: 'europe',
    accent: '#2d5f8b',
    accentDark: '#1f4567',
    description:
      'Unia Europejska to wspólnota 27 państw oparta na traktatach: unii celnej, rynku wewnętrznym i wspólnych politykach. Polska należy do niej od 1 maja 2004 r.',
    facts: [
      'Polska w UE od 1 maja 2004 r. — razem z 9 innymi państwami (największe rozszerzenie w historii).',
      'Cztery swobody: przepływ osób, towarów, usług i kapitału.',
      'Polska w strefie Schengen od 21 grudnia 2007 r.; nie należy do strefy euro.',
      'Najważniejsze instytucje: Komisja Europejska, Parlament Europejski, Rada UE, Rada Europejska, TSUE.',
    ],
    memberWord: 'państwo członkowskie UE',
    nonMemberWord: 'poza Unią Europejską',
    members: EU_MEMBERS,
    notes: {
      '616': 'Polska — członek od 1 maja 2004 r.',
      '191': 'Chorwacja — członek od 1 lipca 2013 r. (najmłodszy członek UE).',
      '826': 'Zjednoczone Królestwo — poza UE od 1 lutego 2020 r. (brexit).',
      '578': 'Norwegia — poza UE, ale w Europejskim Obszarze Gospodarczym i strefie Schengen.',
      '756': 'Szwajcaria — poza UE; umowy dwustronne i członkostwo w Schengen.',
      '804': 'Ukraina — kandydat do UE (od 2022 r.); negocjacje akcesyjne otwarte w 2024 r.',
      '498': 'Mołdawia — kandydat do UE (od 2022 r.); negocjacje akcesyjne otwarte w 2024 r.',
      '792': 'Turcja — kandydat od 1999 r.; negocjacje zawieszone.',
      '499': 'Czarnogóra — kandydat od 2010 r.',
      '688': 'Serbia — kandydat od 2012 r.',
      '008': 'Albania — kandydat od 2014 r.',
      '807': 'Macedonia Północna — kandydat od 2005 r.',
      '070': 'Bośnia i Hercegowina — kandydat od 2022 r.',
      '268': 'Gruzja — kandydat od 2023 r.',
      '352': 'Islandia — poza UE, członek EOG i Schengen.',
      '438': 'Liechtenstein — poza UE, członek EOG i Schengen.',
    },
  },
  nato: {
    id: 'nato',
    tab: 'NATO',
    title: 'NATO — Organizacja Traktatu Północnoatlantyckiego',
    stat: '32 państwa',
    statLabel: 'członkowskie (od 7 marca 2024 r.)',
    view: 'europe',
    accent: '#245447',
    accentDark: '#173f35',
    description:
      'Sojusz wojskowy założony w 1949 r. w Waszyngtonie. Kluczowa zasada to art. 5 traktatu: zbrojna napaść na jednego członka jest napaścią na wszystkich.',
    facts: [
      'Polska w NATO od 12 marca 1999 r. — razem z Czechami i Węgrami.',
      'O przystąpieniu zdecydowały Sejm, Senat i Prezydent — bez referendum.',
      'Siedziba: Bruksela; dowództwo operacyjne SHAPE: Mons w Belgii.',
      'Najnowsi członkowie: Finlandia (4 kwietnia 2023) i Szwecja (7 marca 2024).',
      'Wydatki na obronność: państwa NATO uzgodniły minimum 2% PKB (Polska wydaje wyraźnie więcej).',
    ],
    memberWord: 'państwo członkowskie NATO',
    nonMemberWord: 'poza NATO',
    members: NATO_MEMBERS,
    notes: {
      '616': 'Polska — członek od 12 marca 1999 r.',
      '840': 'Stany Zjednoczone — członek założyciel NATO (4 kwietnia 1949 r.); poza kadrem mapy Europy.',
      '124': 'Kanada — członek założyciel NATO (4 kwietnia 1949 r.); na mapie widać tylko wschodni skrawek kraju.',
      '203': 'Czechy — członek od 12 marca 1999 r.',
      '348': 'Węgry — członek od 12 marca 1999 r.',
      '752': 'Szwecja — członek od 7 marca 2024 r. (najnowszy członek).',
      '246': 'Finlandia — członek od 4 kwietnia 2023 r.',
      '499': 'Czarnogóra — członek od 5 czerwca 2017 r.',
      '807': 'Macedonia Północna — członek od 27 marca 2020 r.',
      '008': 'Albania — członek od 1 kwietnia 2009 r.',
      '191': 'Chorwacja — członek od 1 kwietnia 2009 r.',
      '792': 'Turcja — członek od 18 lutego 1952 r.',
      '276': 'Niemcy — członek od 6 maja 1955 r. (jako RFN).',
      '040': 'Austria — poza NATO; polityka neutralności.',
      '756': 'Szwajcaria — poza NATO; polityka neutralności.',
      '372': 'Irlandia — poza NATO; polityka neutralności.',
      '196': 'Cypr — poza NATO.',
      '470': 'Malta — poza NATO.',
      '804': 'Ukraina — poza NATO.',
      '112': 'Białoruś — poza NATO.',
      '643': 'Rosja — poza NATO.',
    },
  },
  obwe: {
    id: 'obwe',
    tab: 'OBWE',
    title: 'OBWE — Organizacja Bezpieczeństwa i Współpracy w Europie',
    stat: '57 państw',
    statLabel: 'uczestniczących — od Europy po Azję Centralną i Amerykę Północną',
    view: 'world',
    accent: '#96602b',
    accentDark: '#74471d',
    description:
      'Największa regionalna organizacja bezpieczeństwa na świecie. Powstała z KBWE (Akt końcowy w Helsinkach, 1975 r.); od 1995 r. działa jako OBWE. Zajmuje się bezpieczeństwem, prawami człowieka i wyborami.',
    facts: [
      'Polska była państwem założycielem KBWE (1975) i przewodniczyła OBWE w 2022 r.',
      'W 2026 r. przewodniczy Szwajcaria (Ignazio Cassis); w 2027 r. — Norwegia.',
      'Siedziba: Wiedeń. Decyzje podejmowane są przez konsensus (zgodę wszystkich).',
      'Państwa uczestniczące to nie tylko Europa: także USA, Kanada, Rosja, Turcja i państwa Azji Centralnej.',
    ],
    memberWord: 'państwo uczestniczące OBWE',
    nonMemberWord: 'poza OBWE',
    members: OSCE_MEMBERS,
    notes: {
      '616': 'Polska — państwo uczestniczące; przewodniczyła OBWE w 2022 r.',
      '756': 'Szwajcaria — przewodniczy OBWE w 2026 r.',
      '578': 'Norwegia — będzie przewodniczyć OBWE w 2027 r.',
      '336': 'Watykan — państwo uczestniczące OBWE.',
      '643': 'Rosja — państwo uczestniczące OBWE.',
      '112': 'Białoruś — państwo uczestniczące OBWE.',
      '496': 'Mongolia — państwo uczestniczące OBWE.',
      '840': 'Stany Zjednoczone — państwo uczestniczące OBWE.',
      '124': 'Kanada — państwo uczestniczące OBWE.',
    },
    listNote: 'OBWE nie ma „członków” — jej 57 państw to „państwa uczestniczące”.',
  },
  onz: {
    id: 'onz',
    tab: 'ONZ',
    title: 'ONZ — Organizacja Narodów Zjednoczonych',
    stat: '193 państwa',
    statLabel: 'członkowskie + 2 stałych obserwatorów (Watykan, Palestyna)',
    view: 'world',
    accent: '#2a6f97',
    accentDark: '#1e5271',
    description:
      'Największa organizacja międzynarodowa świata, założona 24 października 1945 r. w San Francisco. Jej cele to pokój i bezpieczeństwo, prawa człowieka, pomoc rozwojowa i współpraca międzynarodowa.',
    facts: [
      'Polska jest członkiem założycielem ONZ (24 października 1945 r.).',
      'Siedziba główna: Nowy Jork. Główne organy: Zgromadzenie Ogólne, Rada Bezpieczeństwa, Rada Gospodarcza i Społeczna, MTS, Sekretariat.',
      'W Zgromadzeniu Ogólnym każde państwo ma jeden głos.',
      'Watykan i Palestyna mają status stałych obserwatorów — nie są członkami ONZ.',
      'Agencje ONZ to m.in. WHO, UNESCO, UNICEF, FAO i MOP.',
    ],
    memberWord: 'państwo członkowskie ONZ',
    nonMemberWord: 'poza ONZ',
    members: UN_MEMBERS,
    notes: {
      '616': 'Polska — członek założyciel ONZ (24 października 1945 r.).',
      '840': 'Stany Zjednoczone — siedziba główna ONZ w Nowym Jorku.',
      '336': 'Watykan — stały obserwator ONZ (nie jest członkiem).',
      '275': 'Palestyna — stały obserwator ONZ (nie jest członkiem).',
      '158': 'Tajwan — nie jest członkiem ONZ.',
      'Kosovo': 'Kosowo — nie jest członkiem ONZ.',
      '732': 'Sahara Zachodnia — terytorium niesamodzielne, nie jest członkiem ONZ.',
      '643': 'Rosja — członek ONZ i stały członek Rady Bezpieczeństwa.',
    },
    listNote: 'Tuvalu — jeden z 193 członków ONZ — jest zbyt małe, aby było widoczne na mapie świata w tej skali (jest na liście państw).',
  },
  'rb-onz': {
    id: 'rb-onz',
    tab: 'Rada Bezpieczeństwa ONZ',
    title: 'Rada Bezpieczeństwa ONZ',
    stat: '15 członków',
    statLabel: '5 stałych z prawem weta + 10 niestałych wybieranych na 2 lata',
    view: 'world',
    accent: '#a3452c',
    accentDark: '#7f2f1c',
    description:
      'Główny organ ONZ odpowiedzialny za utrzymanie pokoju i bezpieczeństwa międzynarodowego. Ma 15 członków: 5 stałych i 10 niestałych wybieranych przez Zgromadzenie Ogólne na dwuletnie kadencje.',
    facts: [
      'Stali członkowie (od 1945 r.): Chiny, Francja, Rosja (miejsce ZSRR), Wielka Brytania, Stany Zjednoczone.',
      'Stały członek może zgłosić weto wobec projektu uchwały merytorycznej.',
      'Uchwała wymaga co najmniej 9 głosów „za” oraz braku weta stałego członka.',
      'Niestały w 2026 r. (kadencja do 2026): Dania, Grecja, Pakistan, Panama, Somalia; (do 2027): Bahrajn, Kolumbia, DR Konga, Łotwa, Liberia.',
      'Od 1 stycznia 2027 r. dołączą: Austria, Kirgistan, Portugalia, Trynidad i Tobago, Zimbabwe.',
      'Od 2022 r. po użyciu weta Zgromadzenie Ogólne zbiera się w ciągu 10 dni roboczych.',
    ],
    memberWord: 'członek Rady Bezpieczeństwa ONZ',
    nonMemberWord: 'poza Radą Bezpieczeństwa',
    members: UNSC_MEMBERS,
    groups: [
      {
        key: 'permanent',
        label: 'Stali członkowie (prawo weta)',
        color: '#a3452c',
        keys: UNSC_PERMANENT,
        hint: 'Chiny, Francja, Rosja, Wielka Brytania, Stany Zjednoczone',
      },
      {
        key: 'elected-2027',
        label: 'Niestali — kadencja do końca 2027 r.',
        color: '#d28a3c',
        keys: UNSC_ELECTED_2026_2027,
        hint: 'Bahrajn, Kolumbia, DR Konga, Łotwa, Liberia',
      },
      {
        key: 'elected-2026',
        label: 'Niestali — kadencja do końca 2026 r.',
        color: '#e7bd7a',
        keys: UNSC_ELECTED_2025_2026,
        hint: 'Dania, Grecja, Pakistan, Panama, Somalia',
      },
    ],
    notes: {
      '156': 'Chiny — stały członek (prawo weta).',
      '250': 'Francja — stały członek (prawo weta).',
      '643': 'Rosja — stały członek (prawo weta; miejsce ZSRR od 1945 r.).',
      '826': 'Zjednoczone Królestwo — stały członek (prawo weta).',
      '840': 'Stany Zjednoczone — stały członek (prawo weta).',
      '048': 'Bahrajn — niestały członek (kadencja do końca 2027 r.).',
      '170': 'Kolumbia — niestały członek (kadencja do końca 2027 r.).',
      '180': 'Demokratyczna Republika Konga — niestały członek (kadencja do końca 2027 r.).',
      '428': 'Łotwa — niestały członek (kadencja do końca 2027 r.).',
      '430': 'Liberia — niestały członek (kadencja do końca 2027 r.).',
      '208': 'Dania — niestały członek (kadencja do końca 2026 r.).',
      '300': 'Grecja — niestały członek (kadencja do końca 2026 r.).',
      '586': 'Pakistan — niestały członek (kadencja do końca 2026 r.).',
      '591': 'Panama — niestały członek (kadencja do końca 2026 r.).',
      '706': 'Somalia — niestały członek (kadencja do końca 2026 r.).',
    },
  },
}

/* ------------------------------------------------------------------ */
/*  Mapa instytucji                                                   */
/* ------------------------------------------------------------------ */

export interface Institution {
  name: string
  note: string
}

export interface InstitutionCity {
  id: string
  city: string
  country: string
  coords: [number, number]
  label: { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }
  institutions: Institution[]
  offMap?: boolean
}

export const INSTITUTION_CITIES: InstitutionCity[] = [
  {
    id: 'bruksela',
    city: 'Bruksela',
    country: 'Belgia',
    coords: [4.3517, 50.8503],
    label: { dx: 11, dy: -9, anchor: 'start' },
    institutions: [
      { name: 'Komisja Europejska', note: 'inicjatywa ustawodawcza, egzekwowanie prawa UE; 27 komisarzy' },
      { name: 'Rada Unii Europejskiej', note: 'ministrowie państw członkowskich; stanowi prawo razem z Parlamentem' },
      { name: 'Rada Europejska', note: 'szczyt przywódców państw UE; wyznacza kierunki rozwoju' },
      { name: 'Parlament Europejski (siedziba robocza)', note: 'obrady plenarne i komisje; oficjalna siedziba to Strasburg' },
      { name: 'Kwatera Główna NATO', note: 'Rada Północnoatlantycka i stałe przedstawicielstwa państw' },
      { name: 'Komitet Ekonomiczno-Społeczny i Komitet Regionów', note: 'organy doradcze UE' },
    ],
  },
  {
    id: 'haga',
    city: 'Haga',
    country: 'Holandia',
    coords: [4.3007, 52.0705],
    label: { dx: -11, dy: 4, anchor: 'end' },
    institutions: [
      { name: 'Międzynarodowy Trybunał Sprawiedliwości (MTS)', note: 'główny organ sądowy ONZ; rozstrzyga spory między państwami' },
      { name: 'Międzynarodowy Trybunał Karny (MTK)', note: 'osądza osoby o zbrodnie ludobójstwa, wojenne, przeciwko ludzkości i agresji' },
      { name: 'Europol', note: 'agencja UE ds. współpracy policji' },
      { name: 'Eurojust', note: 'agencja UE ds. współpracy wymiarów sprawiedliwości' },
      { name: 'OPCW', note: 'Organizacja ds. Zakazu Broni Chemicznej' },
    ],
  },
  {
    id: 'mons',
    city: 'Mons',
    country: 'Belgia',
    coords: [3.955, 50.454],
    label: { dx: -11, dy: 13, anchor: 'end' },
    institutions: [{ name: 'SHAPE', note: 'Naczelne Dowództwo Sojuszniczych Sił w Europie (NATO)' }],
  },
  {
    id: 'strasburg',
    city: 'Strasburg',
    country: 'Francja',
    coords: [7.7521, 48.5734],
    label: { dx: 11, dy: 16, anchor: 'start' },
    institutions: [
      { name: 'Parlament Europejski (siedziba oficjalna)', note: '12 sesji plenarnych w roku; stąd pochodzi nazwa „Strasburg” w prawie UE' },
      { name: 'Rada Europy', note: '47 państw; ochrona praw człowieka i demokracji (nie jest organem UE)' },
      { name: 'Europejski Trybunał Praw Człowieka', note: 'orzeka w sprawach skarg na naruszenie Europejskiej Konwencji Praw Człowieka' },
    ],
  },
  {
    id: 'luksemburg',
    city: 'Luksemburg',
    country: 'Luksemburg',
    coords: [6.1296, 49.6116],
    label: { dx: -11, dy: 13, anchor: 'end' },
    institutions: [
      { name: 'Trybunał Sprawiedliwości Unii Europejskiej (TSUE)', note: 'wykładnia i ważność prawa UE' },
      { name: 'Europejski Trybunał Obrachunkowy', note: 'kontrola wydatków i budżetu UE' },
      { name: 'Europejski Bank Inwestycyjny', note: 'bank UE; kredytuje inwestycje publiczne' },
      { name: 'Eurostat', note: 'urząd statystyczny Unii Europejskiej' },
    ],
  },
  {
    id: 'frankfurt',
    city: 'Frankfurt nad Menem',
    country: 'Niemcy',
    coords: [8.6821, 50.1109],
    label: { dx: 11, dy: -8, anchor: 'start' },
    institutions: [
      { name: 'Europejski Bank Centralny (EBC)', note: 'polityka pieniężna strefy euro; siedziba od 1998 r.' },
      { name: 'Europejski System Banków Centralnych', note: 'EBC i banki centralne państw strefy euro' },
    ],
  },
  {
    id: 'genewa',
    city: 'Genewa',
    country: 'Szwajcaria',
    coords: [6.1432, 46.2044],
    label: { dx: -11, dy: 13, anchor: 'end' },
    institutions: [
      { name: 'ONZ — Biuro w Genewie', note: 'Palais des Nations; drugi co do wielkości ośrodek ONZ' },
      { name: 'Rada Praw Człowieka ONZ', note: '47 państw; monitoruje sytuację praw człowieka na świecie' },
      { name: 'WHO', note: 'Światowa Organizacja Zdrowia' },
      { name: 'MOP (ILO)', note: 'Międzynarodowa Organizacja Pracy' },
      { name: 'WTO', note: 'Światowa Organizacja Handlu' },
      { name: 'WIPO', note: 'Światowa Organizacja Własności Intelektualnej' },
      { name: 'MKCK', note: 'Międzynarodowy Komitet Czerwonego Krzyża (organizacja pozarządowa)' },
    ],
  },
  {
    id: 'wieden',
    city: 'Wiedeń',
    country: 'Austria',
    coords: [16.3738, 48.2082],
    label: { dx: 11, dy: 5, anchor: 'start' },
    institutions: [
      { name: 'OBWE', note: 'Sekretariat, Rada Stała i przedstawicielstwa 57 państw uczestniczących' },
      { name: 'ONZ — Biuro w Wiedniu', note: 'UNOV; trzeci ośrodek ONZ w Europie' },
      { name: 'MAEA', note: 'Międzynarodowa Agencja Energii Atomowej' },
      { name: 'UNODC', note: 'Biuro ONZ ds. Narkotyków i Przestępczości' },
    ],
  },
  {
    id: 'paryz',
    city: 'Paryż',
    country: 'Francja',
    coords: [2.3522, 48.8566],
    label: { dx: -11, dy: -8, anchor: 'end' },
    institutions: [
      { name: 'UNESCO', note: 'edukacja, nauka i kultura; siedziba od 1946 r.' },
      { name: 'OECD', note: 'Organizacja Współpracy Gospodarczej i Rozwoju' },
    ],
  },
  {
    id: 'rzym',
    city: 'Rzym',
    country: 'Włochy',
    coords: [12.4964, 41.9028],
    label: { dx: 11, dy: 14, anchor: 'start' },
    institutions: [
      { name: 'FAO', note: 'Organizacja Narodów Zjednoczonych ds. Wyżywienia i Rolnictwa' },
      { name: 'FIDA (IFAD)', note: 'Międzynarodowy Fundusz Rozwoju Rolnictwa' },
    ],
  },
  {
    id: 'nowy-jork',
    city: 'Nowy Jork',
    country: 'Stany Zjednoczone',
    coords: [-74.006, 40.7128],
    label: { dx: 0, dy: 0, anchor: 'start' },
    offMap: true,
    institutions: [
      { name: 'ONZ — siedziba główna', note: 'Zgromadzenie Ogólne, Rada Bezpieczeństwa, Sekretariat, Rada Gospodarcza i Społeczna' },
      { name: 'UNICEF', note: 'Fundusz Narodów Zjednoczonych na rzecz Dzieci' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/*  Ludzie władzy                                                     */
/* ------------------------------------------------------------------ */

export interface Person {
  id: string
  name: string
  role: string
  period: string
  photo: string
  photoAlt: string
  photoPosition?: string
  photoCredit: string
  photoLicense: string
  photoSource: string
  bio: string
  facts: string[]
}

export const PEOPLE: Record<string, Person> = {
  nawrocki: {
    id: 'nawrocki',
    name: 'Karol Nawrocki',
    role: 'Prezydent Rzeczypospolitej Polskiej',
    period: 'od 6 sierpnia 2025 r.',
    photo: karolNawrockiPhoto,
    photoAlt: 'Karol Nawrocki w 2025 roku',
    photoPosition: '50% 30%',
    photoCredit: 'DHS / Tia Dufour',
    photoLicense: 'domena publiczna (USA)',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Karol_Nawrocki_in_2025.jpg',
    bio: 'Historyk, w latach 2021–2025 prezes Instytutu Pamięci Narodowej. Zwyciężył w wyborach prezydenckich w 2025 r.; 6 sierpnia 2025 r. złożył przysięgę jako Prezydent RP.',
    facts: [
      'Głowa państwa: reprezentuje Polskę na zewnątrz i ratyfikuje umowy międzynarodowe.',
      'Powołuje premiera i Radę Ministrów; może zawetować ustawę (Sejm odrzuca weto większością 3/5 głosów).',
      'Naczelny dowódca Sił Zbrojnych RP; kadencja trwa 5 lat.',
    ],
  },
  tusk: {
    id: 'tusk',
    name: 'Donald Tusk',
    role: 'Prezes Rady Ministrów',
    period: 'od 13 grudnia 2023 r.',
    photo: donaldTuskPhoto,
    photoAlt: 'Donald Tusk, Prezes Rady Ministrów',
    photoPosition: '50% 25%',
    photoCredit: 'Kancelaria Prezesa Rady Ministrów',
    photoLicense: 'CC BY 3.0 PL',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Donald_Tusk_KPRM_HQ.jpg',
    bio: 'Przewodniczący Platformy Obywatelskiej; premier w latach 2007–2014 i przewodniczący Rady Europejskiej w latach 2014–2019. Od 13 grudnia 2023 r. stoi na czele trzeciego rządu Donalda Tuska.',
    facts: [
      'Kieruje pracami Rady Ministrów i reprezentuje rząd.',
      'Odpowiada przed Sejmem; kontrasygnuje akty prawne prezydenta.',
      'Nadzoruje pracę ministrów i realizację budżetu państwa.',
    ],
  },
  czarzasty: {
    id: 'czarzasty',
    name: 'Włodzimierz Czarzasty',
    role: 'Marszałek Sejmu',
    period: 'od 18 listopada 2025 r.',
    photo: wlodzimierzCzarzastyPhoto,
    photoAlt: 'Włodzimierz Czarzasty w 2025 roku',
    photoPosition: '50% 22%',
    photoCredit: 'Zack Masternak / Klub Lewicy',
    photoLicense: 'domena publiczna',
    photoSource: 'https://commons.wikimedia.org/wiki/File:W%C5%82odzimierz_Czarzasty_2025_(cropped).jpg',
    bio: 'Politolog, poseł od 2019 r., w latach 2023–2025 wicemarszałek Sejmu. 18 listopada 2025 r. wybrany marszałkiem Sejmu X kadencji (236 głosów za).',
    facts: [
      'Przewodniczy obradom Sejmu i strzeże praw izby.',
      'W razie opróżnienia urzędu Prezydenta RP pełni jego obowiązki do czasu wyboru nowego prezydenta (art. 131 Konstytucji).',
      'Wraz z wicemarszałkami tworzy Prezydium Sejmu i reprezentuje izbę na zewnątrz.',
    ],
  },
  kidawa: {
    id: 'kidawa',
    name: 'Małgorzata Kidawa-Błońska',
    role: 'Marszałek Senatu',
    period: 'od 13 listopada 2023 r.',
    photo: malgorzataKidawaBlonskaPhoto,
    photoAlt: 'Małgorzata Kidawa-Błońska, Marszałek Senatu',
    photoPosition: '50% 20%',
    photoCredit: 'Piotr Molęcki / Kancelaria Sejmu',
    photoLicense: 'CC BY 4.0',
    photoSource:
      'https://commons.wikimedia.org/wiki/File:Ma%C5%82gorzata_Kidawa-B%C5%82o%C5%84ska_stycze%C5%84,_2026_(cropped).jpg',
    bio: 'Socjolog, posłanka na Sejm V–IX kadencji, w 2015 r. marszałek Sejmu VII kadencji. Marszałek Senatu XI kadencji od 13 listopada 2023 r. (66 głosów).',
    facts: [
      'Przewodniczy obradom Senatu i kieruje pracami Prezydium Senatu.',
      'Zastępuje Prezydenta RP, gdy obowiązków tych nie może pełnić Marszałek Sejmu.',
      'Czuwa nad przestrzeganiem regulaminu izby wyższej.',
    ],
  },
  kwasniewski: {
    id: 'kwasniewski',
    name: 'Aleksander Kwaśniewski',
    role: 'Prezydent RP w latach 1995–2005',
    period: '23 grudnia 1995 – 23 grudnia 2005',
    photo: aleksanderKwasniewskiPhoto,
    photoAlt: 'Aleksander Kwaśniewski w 2025 roku',
    photoPosition: '50% 20%',
    photoCredit: 'Zack Masternak / Klub Lewicy',
    photoLicense: 'domena publiczna',
    photoSource:
      'https://commons.wikimedia.org/wiki/File:Aleksander_Kwa%C5%9Bniewski_(grudzie%C5%84,_2025)_(cropped).jpg',
    bio: 'Prezydent RP obu kadencji (23 XII 1995 – 23 XII 2005). Za jego urzędowania Polska wstąpiła do NATO (12 marca 1999) i Unii Europejskiej (1 maja 2004).',
    facts: [
      '12 marca 1999 r. — Polska przystępuje do NATO.',
      '23 lipca 2003 r. — ratyfikuje traktat akcesyjny do UE po referendum z 7–8 czerwca 2003 r.',
      '1 maja 2004 r. — Polska zostaje członkiem Unii Europejskiej.',
    ],
  },
  buzek: {
    id: 'buzek',
    name: 'Jerzy Buzek',
    role: 'Prezes Rady Ministrów w latach 1997–2001',
    period: '31 października 1997 – 19 października 2001',
    photo: jerzyBuzekPhoto,
    photoAlt: 'Jerzy Buzek — oficjalny portret',
    photoPosition: '50% 20%',
    photoCredit: '© European Union – Source: EP',
    photoLicense: 'licencja Parlamentu Europejskiego',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Official_portrait_of_Jerzy_Buzek_(cropped).jpg',
    bio: 'Inżynier i polityk, premier w latach 1997–2001. W 1999 r. kierował rządem w chwili wejścia Polski do NATO; później przewodniczący Parlamentu Europejskiego (2009–2012).',
    facts: [
      '12 marca 1999 r. — Polska, Czechy i Węgry przystępują do NATO.',
      'Rząd prowadził negocjacje akcesyjne z UE rozpoczęte w 1998 r.',
      'Od 1999 r. Polskę obejmują gwarancje bezpieczeństwa z art. 5 traktatu waszyngtońskiego.',
    ],
  },
  miller: {
    id: 'miller',
    name: 'Leszek Miller',
    role: 'Prezes Rady Ministrów w latach 2001–2004',
    period: '19 października 2001 – 2 maja 2004',
    photo: leszekMillerPhoto,
    photoAlt: 'Leszek Miller w 2001 roku',
    photoPosition: '50% 20%',
    photoCredit: 'Presidential Press and Information Office (Kremlin.ru)',
    photoLicense: 'CC BY 4.0',
    photoSource:
      'https://commons.wikimedia.org/wiki/File:Leszek_Miller_2001_(cropped)_upscaled.jpg',
    bio: 'Polityk SLD, premier od 19 października 2001 r. do 2 maja 2004 r. Jego rząd zakończył negocjacje z UE, podpisał traktat akcesyjny i przeprowadził referendum europejskie.',
    facts: [
      '16 kwietnia 2003 r. — podpisuje traktat akcesyjny w Atenach.',
      '7–8 czerwca 2003 r. — referendum: 77,45% głosów za przy frekwencji 58,85%.',
      '2 maja 2004 r. — dzień po wejściu Polski do UE podaje rząd do dymisji.',
    ],
  },
  belka: {
    id: 'belka',
    name: 'Marek Belka',
    role: 'Prezes Rady Ministrów w latach 2004–2005',
    period: '2 maja 2004 – 31 października 2005',
    photo: marekBelkaPhoto,
    photoAlt: 'Marek Belka — portret NBP',
    photoPosition: '50% 20%',
    photoCredit: 'Archiwum NBP',
    photoLicense: 'CC BY-SA 2.0',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Marek_Belka_NBP.jpg',
    bio: 'Ekonomista, wcześniej minister finansów. Powołany na premiera 2 maja 2004 r. — dzień po wejściu Polski do UE; później prezes Narodowego Banku Polskiego (2010–2016).',
    facts: [
      '2 maja 2004 r. — obejmuje urząd premiera dzień po akcesji Polski do UE.',
      '14 maja 2004 r. — jego rząd uzyskuje wotum zaufania Sejmu.',
      '31 października 2005 r. — kończy urzędowanie po wyborach parlamentarnych.',
    ],
  },
}

export const CURRENT_LEADERS = [PEOPLE.nawrocki, PEOPLE.tusk, PEOPLE.czarzasty, PEOPLE.kidawa]

export interface AccessionEvent {
  id: 'nato' | 'eu'
  badge: string
  date: string
  title: string
  lead: string
  facts: string[]
  leaderIds: string[]
}

export const ACCESSION_EVENTS: AccessionEvent[] = [
  {
    id: 'nato',
    badge: 'NATO',
    date: '12 marca 1999 r.',
    title: 'Polska wchodzi do NATO',
    lead: 'Polska, Czechy i Węgry zostały pierwszymi państwami byłego bloku wschodniego przyjętymi do Sojuszu Północnoatlantyckiego.',
    facts: [
      '12 marca 1999 r. — minister spraw zagranicznych Bronisław Geremek składa akt przystąpienia w Independence (USA).',
      'O przystąpieniu zdecydowały Sejm, Senat i Prezydent — bez referendum.',
      'Art. 5 traktatu waszyngtońskiego: zbrojna napaść na jednego członka to napaść na wszystkich.',
      'Dziś NATO liczy 32 państwa — od 2024 r. należy do niego także Szwecja.',
    ],
    leaderIds: ['kwasniewski', 'buzek'],
  },
  {
    id: 'eu',
    badge: 'Unia Europejska',
    date: '1 maja 2004 r.',
    title: 'Polska wchodzi do Unii Europejskiej',
    lead: 'Polska wraz z dziewięcioma innymi państwami została członkiem UE w największym rozszerzeniu w historii Wspólnoty.',
    facts: [
      '7–8 czerwca 2003 r. — referendum akcesyjne: 77,45% głosów „za”, frekwencja 58,85%.',
      '16 kwietnia 2003 r. — traktat akcesyjny podpisany w Atenach; 23 lipca 2003 r. ratyfikowany przez prezydenta.',
      '1 maja 2004 r. — Polska zostaje 25. państwem członkowskim UE (obok Cypru, Czech, Estonii, Litwy, Łotwy, Malty, Słowacji, Słowenii i Węgier).',
      '21 grudnia 2007 r. — Polska wchodzi do strefy Schengen.',
    ],
    leaderIds: ['kwasniewski', 'miller', 'belka'],
  },
]

export const ATLAS_SOURCES = [
  'GUS, Narodowy Spis Powszechny Ludności i Mieszkań 2021 — tablice o przynależności wyznaniowej (TABL.1, TABL.6)',
  'GUS, „Wyznania religijne w Polsce 2022–2024” (Warszawa 2025) — mapa 4.4',
  'Granice powiatów: Geoportal.gov.pl / PRG (dane z sierpnia 2025 r., uproszczone)',
  'Granice państw: Natural Earth (world-atlas)',
  'MSWiA — Urzędowy Rejestr Gmin, w których jest używany język pomocniczy (stan na 16.04.2021; liczba gmin bez zmian na 22.05.2025 — CKE)',
  'Komisja Europejska, NATO, OBWE, ONZ — strony instytucji (stan: grudzień 2026 r.)',
]
