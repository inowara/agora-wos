import { useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type RefObject } from 'react'
import { geoConicConformal, geoEqualEarth, geoMercator, geoPath, type GeoProjection } from 'd3-geo'
import { feature } from 'topojson-client'
import type { FeatureCollection, Geometry, MultiPoint, MultiPolygon, Polygon } from 'geojson'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { Check, Info, MapPin, Minus, Plus } from 'lucide-react'
import worldTopoUrl from 'world-atlas/countries-50m.json?url'
import powiatyUrl from '../assets/atlas/powiaty-polska.json?url'
import {
  AUX_GMINA_COUNT,
  AUX_LANGUAGES,
  AUX_LANGUAGE_ORDER,
  AUX_POWIATY,
  AUX_POWIAT_BY_CODE,
  INSTITUTION_CITIES,
  MINORITY_STYLES,
  MINORITY_THRESHOLD,
  NON_MEMBER_ACTIVE_FILL,
  NON_MEMBER_FILL,
  ORG_MAPS,
  RELIGION_CATHOLIC_CLASSES,
  RELIGION_MARKERS,
  RELIGION_NEUTRAL,
  auxLanguageCounts,
  catholicClass,
  polishCountryName,
  religionNational,
  religionPowiats,
  type AtlasMapId,
  type InstitutionCity,
  type OrgMap,
  type ReligionPowiat,
} from '../data/atlas'

/* ------------------------------------------------------------------ */
/*  Ładowanie danych geograficznych (z cache na poziomie modułu)      */
/* ------------------------------------------------------------------ */

const geoCache = new Map<string, Promise<unknown>>()

function loadGeo<T>(url: string): Promise<T> {
  let promise = geoCache.get(url) as Promise<T> | undefined
  if (!promise) {
    promise = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`Nie udało się pobrać mapy (HTTP ${response.status})`)
      return response.json() as Promise<T>
    })
    promise.catch(() => geoCache.delete(url))
    geoCache.set(url, promise)
  }
  return promise
}

function useGeoData<T>(url: string): { data: T | null; error: boolean } {
  const [state, setState] = useState<{ url: string; data: T | null; error: boolean }>({ url, data: null, error: false })
  useEffect(() => {
    let alive = true
    loadGeo<T>(url)
      .then((data) => {
        if (alive) setState({ url, data, error: false })
      })
      .catch(() => {
        if (alive) setState({ url, data: null, error: true })
      })
    return () => {
      alive = false
    }
  }, [url])
  if (state.url !== url) return { data: null, error: false }
  return { data: state.data, error: state.error }
}

/* ------------------------------------------------------------------ */
/*  Narzędzia                                                         */
/* ------------------------------------------------------------------ */

const fmt1 = (value: number) => `${value.toLocaleString('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
const fmt2 = (value: number) => `${value.toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`

type BBox = [number, number, number, number]

function bboxPoints([west, south, east, north]: BBox): MultiPoint {
  const coordinates: [number, number][] = []
  for (let lon = west; lon <= east; lon += 1) coordinates.push([lon, south], [lon, north])
  for (let lat = south; lat <= north; lat += 1) coordinates.push([west, lat], [east, lat])
  return { type: 'MultiPoint', coordinates }
}

function cleanDenomination(label: string): string {
  if (label.includes('greckokatolicki')) return 'Kościół greckokatolicki'
  if (label.includes('rzymskokatolicki')) return 'Kościół rzymskokatolicki'
  return label
}

function formatPowiatName(name: string): string {
  if (name.startsWith('M. ')) return `${name.slice(3)} (miasto na prawach powiatu)`
  return `powiat ${name}`
}

/** Tooltipy pokazujemy tylko na urządzeniach z kursorem — na dotyku szczegóły trafiają do panelu obok mapy. */
function canHover(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
}

/** Na wąskich ekranach mapa jest szersza niż kontener — startujemy z widokiem wyśrodkowanym. */
function useCenteredScroll(ready: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ready) return
    const element = ref.current
    if (!element) return
    element.scrollLeft = Math.max(0, (element.scrollWidth - element.clientWidth) / 2)
  }, [ready])
  return ref
}

/* ------------------------------------------------------------------ */
/*  Wspólne elementy UI                                               */
/* ------------------------------------------------------------------ */

interface TooltipState {
  x: number
  y: number
  title: string
  lines: string[]
}

function MapTooltip({ tip, wrapRef }: { tip: TooltipState | null; wrapRef: RefObject<HTMLDivElement | null> }) {
  if (!tip) return null
  const width = wrapRef.current?.clientWidth ?? 600
  const flip = tip.x > width - 260
  return (
    <div
      className={`atlas-tooltip ${flip ? 'atlas-tooltip--left' : ''}`}
      style={{ left: tip.x, top: tip.y }}
      role="status"
    >
      <strong>{tip.title}</strong>
      {tip.lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  )
}

function LoadingCard({ message }: { message: string }) {
  return (
    <div className="atlas-map-card atlas-map-card--loading" role="status">
      <span className="atlas-spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}

function ErrorCard() {
  return (
    <div className="atlas-map-card atlas-map-card--loading" role="alert">
      <p>Nie udało się wczytać mapy. Sprawdź połączenie z internetem i odśwież stronę.</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Mapy świata / Europy — państwa                                    */
/* ------------------------------------------------------------------ */

type WorldView = 'europe' | 'world' | 'institutions'

interface WorldRegion {
  uid: string
  key: string
  name: string
  d: string
}

interface WorldGeometry {
  width: number
  height: number
  projection: GeoProjection
  regions: WorldRegion[]
}

interface WorldFeatureProps {
  name: string
}

type WorldTopology = Topology<{ countries: GeometryCollection<WorldFeatureProps> }>

const WORLD_VIEWS: Record<WorldView, { width: number; height: number; bbox: BBox }> = {
  world: { width: 800, height: 420, bbox: [-180, -58, 180, 84] },
  europe: { width: 760, height: 560, bbox: [-26, 32.5, 48, 72.5] },
  institutions: { width: 720, height: 560, bbox: [-6.5, 40, 22.5, 56.5] },
}

function buildWorldGeometry(topo: WorldTopology, view: WorldView): WorldGeometry {
  const collection = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, WorldFeatureProps>
  const { width, height, bbox } = WORLD_VIEWS[view]
  const projection =
    view === 'world'
      ? geoEqualEarth()
          .fitExtent(
            [
              [6, 6],
              [width - 6, height - 6],
            ],
            bboxPoints(bbox),
          )
          .clipExtent([
            [0, 0],
            [width, height],
          ])
      : view === 'europe'
        ? geoConicConformal()
            .parallels([35, 65])
            .rotate([-14, 0])
            .fitExtent(
              [
                [8, 8],
                [width - 8, height - 8],
              ],
              bboxPoints(bbox),
            )
            .clipExtent([
              [0, 0],
              [width, height],
            ])
        : geoMercator()
            .fitExtent(
              [
                [10, 10],
                [width - 10, height - 10],
              ],
              bboxPoints(bbox),
            )
            .clipExtent([
              [0, 0],
              [width, height],
            ])
  const path = geoPath(projection)
  const regions: WorldRegion[] = []
  collection.features.forEach((item, index) => {
    const id = (item as { id?: string | number }).id
    const topoName = item.properties?.name ?? ''
    const key = id != null ? String(id) : topoName
    if (view === 'world' && key === '010') return // Antarktyda poza kadrem mapy świata
    const d = path(item)
    if (!d) return
    regions.push({ uid: `${key}-${index}`, key, name: polishCountryName(key, topoName), d })
  })
  return { width, height, projection, regions }
}

/* --------------------------- organizacje -------------------------- */

interface SelectedCountry {
  key: string
  name: string
}

function statusFor(org: OrgMap, key: string): { text: string; color: string; member: boolean } {
  const group = org.groups?.find((item) => item.keys.includes(key))
  if (group) return { text: group.label, color: group.color, member: true }
  if (org.members.includes(key)) return { text: org.memberWord, color: org.accentDark, member: true }
  return { text: org.nonMemberWord, color: '#6b6558', member: false }
}

function fillFor(org: OrgMap, key: string): string {
  const group = org.groups?.find((item) => item.keys.includes(key))
  if (group) return group.color
  return org.members.includes(key) ? org.accent : NON_MEMBER_FILL
}

export function OrgMapView({ org }: { org: OrgMap }) {
  const { data: topo, error } = useGeoData<WorldTopology>(worldTopoUrl)
  const [selected, setSelected] = useState<SelectedCountry | null>(null)
  const [tip, setTip] = useState<TooltipState | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  const geometry = useMemo(() => (topo ? buildWorldGeometry(topo, org.view) : null), [topo, org.view])

  const sortedMembers = useMemo(() => {
    const nameByKey = new Map(geometry?.regions.map((region) => [region.key, region.name]) ?? [])
    return [...new Set(org.members)]
      .map((key) => ({ key, name: nameByKey.get(key) ?? polishCountryName(key, key) }))
      .sort((a, b) => a.name.localeCompare(b.name, 'pl'))
  }, [geometry, org.members])

  const scrollRef = useCenteredScroll(Boolean(geometry))

  const paths = useMemo(() => {
    if (!geometry) return null
    return geometry.regions.map((region) => {
      const isMember = org.members.includes(region.key)
      const status = statusFor(org, region.key)
      const isSelected = selected?.key === region.key
      const fill = fillFor(org, region.key)
      return (
        <path
          key={region.uid}
          d={region.d}
          className={`atlas-country ${isMember ? 'is-member' : ''} ${isSelected ? 'is-selected' : ''}`}
          fill={isSelected ? (isMember ? fill : NON_MEMBER_ACTIVE_FILL) : fill}
          stroke={isSelected ? (isMember ? org.accentDark : '#6b6558') : undefined}
          strokeWidth={isSelected ? 1.6 : undefined}
          onClick={() => setSelected({ key: region.key, name: region.name })}
          onMouseMove={(event) => {
            if (!canHover()) return
            const rect = wrapRef.current?.getBoundingClientRect()
            if (!rect) return
            setTip({
              x: event.clientX - rect.left,
              y: event.clientY - rect.top,
              title: region.name,
              lines: [status.member ? status.text : org.nonMemberWord],
            })
          }}
          onMouseLeave={() => setTip(null)}
        >
          <title>{`${region.name} — ${status.member ? status.text : org.nonMemberWord}`}</title>
        </path>
      )
    })
  }, [geometry, org, selected])

  const polandMarker = useMemo(() => {
    if (!geometry || org.view !== 'world') return null
    const point = geometry.projection([19.02, 52.1])
    if (!point) return null
    return (
      <g className="atlas-poland-marker" aria-hidden="true">
        <circle cx={point[0]} cy={point[1]} r={6.5} className="atlas-poland-pulse" />
        <circle cx={point[0]} cy={point[1]} r={3.4} fill="#e7b46f" stroke="#173f35" strokeWidth={1.4} />
        <text x={point[0] + 7} y={point[1] - 5}>
          Polska
        </text>
      </g>
    )
  }, [geometry, org.view])

  if (error) return <ErrorCard />
  if (!topo || !geometry) return <LoadingCard message="Ładowanie mapy…" />

  const selectedStatus = selected ? statusFor(org, selected.key) : null
  const selectedNote = selected ? org.notes[selected.key] : undefined
  const legendRows = org.groups
    ? [
        ...org.groups.map((group) => ({ key: group.key, label: group.label, color: group.color, hint: group.hint })),
        { key: 'none', label: org.nonMemberWord, color: NON_MEMBER_FILL, hint: '' },
      ]
    : [
        { key: 'members', label: org.memberWord, color: org.accent, hint: '' },
        { key: 'none', label: org.nonMemberWord, color: NON_MEMBER_FILL, hint: '' },
      ]

  return (
    <>
      <div className="atlas-map-card">
        <div className="atlas-map-head">
          <div>
            <span className="atlas-map-kicker">{org.view === 'world' ? 'Mapa świata' : 'Mapa Europy'}</span>
            <h3>{org.tab}</h3>
          </div>
          <span className="atlas-map-hint">
            <MapPin size={13} aria-hidden="true" /> Kliknij państwo na mapie
          </span>
        </div>
        <div className="atlas-map-scroll" ref={scrollRef}>
          <div className={`atlas-map-wrap atlas-map-wrap--${org.view}`} ref={wrapRef}>
            <svg
              viewBox={`0 0 ${geometry.width} ${geometry.height}`}
              role="img"
              aria-label={`Mapa: ${org.title}. Zaznaczone państwa: ${org.stat}. Polska jest zaznaczona wśród członków.`}
            >
              <g className="atlas-countries">{paths}</g>
              {polandMarker}
            </svg>
            <MapTooltip tip={tip} wrapRef={wrapRef} />
          </div>
        </div>
        <p className="atlas-map-note">
          Kolory oznaczają przynależność do organizacji; kliknij państwo (także poza organizacją), aby zobaczyć szczegóły.
        </p>
      </div>

      <aside className="atlas-info" aria-label={`Informacje o mapie: ${org.title}`}>
        <span className="eyebrow">Mapa organizacji</span>
        <h2>{org.title}</h2>
        <div className="atlas-stat">
          <strong>{org.stat}</strong>
          <span>{org.statLabel}</span>
        </div>
        <p className="atlas-description">{org.description}</p>

        <div className="atlas-selected" aria-live="polite">
          {selected && selectedStatus ? (
            <>
              <span className="atlas-selected-kicker">Wybrane państwo</span>
              <strong>{selected.name}</strong>
              <span className="atlas-selected-status" style={{ color: selectedStatus.color }}>
                {selectedStatus.text}
              </span>
              {selectedNote && <p>{selectedNote}</p>}
            </>
          ) : (
            <p className="atlas-selected-empty">Kliknij państwo na mapie lub wybierz z listy poniżej, aby zobaczyć jego status i ciekawostki.</p>
          )}
        </div>

        <div className="atlas-legend" aria-label="Legenda mapy">
          {legendRows.map((row) => (
            <div className="atlas-legend-row" key={row.key}>
              <span className="atlas-swatch" style={{ background: row.color }} aria-hidden="true" />
              <div>
                <strong>{row.label}</strong>
                {row.hint && <span>{row.hint}</span>}
              </div>
            </div>
          ))}
        </div>

        <ul className="atlas-facts">
          {org.facts.map((fact) => (
            <li key={fact}>
              <Check size={15} aria-hidden="true" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>

        {org.listNote && (
          <p className="atlas-callout">
            <Info size={15} aria-hidden="true" /> {org.listNote}
          </p>
        )}

        <details className="atlas-members">
          <summary>
            <span className="atlas-members-icon" aria-hidden="true">
              <Plus size={13} strokeWidth={2.8} className="atlas-icon-plus" />
              <Minus size={13} strokeWidth={2.8} className="atlas-icon-minus" />
            </span>
            Lista państw <span className="atlas-members-count">{sortedMembers.length}</span>
          </summary>
          <div className="atlas-member-list">
            {sortedMembers.map((member) => {
              const active = selected?.key === member.key
              const color = fillFor(org, member.key)
              return (
                <button
                  key={member.key}
                  type="button"
                  className={`atlas-member-chip ${active ? 'is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setSelected({ key: member.key, name: member.name })}
                >
                  <span className="atlas-chip-dot" style={{ background: color }} aria-hidden="true" />
                  {member.name}
                </button>
              )
            })}
          </div>
        </details>
      </aside>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Mapa wyznaniowa Polski                                            */
/* ------------------------------------------------------------------ */

interface PowiatProps {
  JPT_KOD_JE: string
  JPT_NAZWA_: string
}

type PowiatFeature = { type: 'Feature'; properties: PowiatProps; geometry: Polygon | MultiPolygon }
type PowiatCollection = { type: 'FeatureCollection'; features: PowiatFeature[] }

function rewindGeometry(geometry: Polygon | MultiPolygon): Polygon | MultiPolygon {
  if (geometry.type === 'Polygon') {
    return { ...geometry, coordinates: geometry.coordinates.map((ring) => [...ring].reverse()) }
  }
  return { ...geometry, coordinates: geometry.coordinates.map((polygon) => polygon.map((ring) => [...ring].reverse())) }
}

// d3-geo oczekuje zewnętrznych pierścieni zgodnych z zasadą prawej ręki (odwrotnie niż RFC 7946).
function rewindCollection(collection: PowiatCollection): PowiatCollection {
  return {
    type: 'FeatureCollection',
    features: collection.features.map((item) => ({ ...item, geometry: rewindGeometry(item.geometry) })),
  }
}

type ReligionMode = 'katolicyzm' | 'mniejszosci'

const RELIGION_SIZE = { width: 640, height: 600 }

interface PowiatPath {
  code: string
  d: string
}

function buildPolandPaths(collection: PowiatCollection): { paths: PowiatPath[]; projection: GeoProjection } {
  const rewinded = rewindCollection(collection)
  const projection = geoMercator().fitExtent(
    [
      [12, 12],
      [RELIGION_SIZE.width - 12, RELIGION_SIZE.height - 12],
    ],
    rewinded as unknown as FeatureCollection<Geometry>,
  )
  const path = geoPath(projection)
  const paths = rewinded.features
    .map((item) => ({ code: item.properties.JPT_KOD_JE, d: path(item) ?? '' }))
    .filter((item) => item.d)
  return { paths, projection }
}

function minorityFill(powiat: ReligionPowiat): string {
  const minority = powiat.min
  if (minority && minority.p >= MINORITY_THRESHOLD && MINORITY_STYLES[minority.k]) {
    return MINORITY_STYLES[minority.k].color
  }
  return RELIGION_NEUTRAL
}

const CLASS_COUNTS = RELIGION_CATHOLIC_CLASSES.map(
  (item) => religionPowiats.filter((powiat) => catholicClass(powiat.catAns).id === item.id).length,
)

const MINORITY_COUNTS = Object.fromEntries(
  Object.keys(MINORITY_STYLES).map((key) => [
    key,
    religionPowiats.filter((powiat) => powiat.min && powiat.min.k === key && powiat.min.p >= MINORITY_THRESHOLD).length,
  ]),
)

const MARKER_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  bohoniki: { dx: -9, dy: -6, anchor: 'end' },
  grabarka: { dx: -9, dy: 13, anchor: 'end' },
  wisla: { dx: -9, dy: 4, anchor: 'end' },
  plock: { dx: -9, dy: -6, anchor: 'end' },
  olsztyn: { dx: 9, dy: -6, anchor: 'start' },
}

export function ReligionMapView() {
  const { data: collection, error } = useGeoData<PowiatCollection>(powiatyUrl)
  const [mode, setMode] = useState<ReligionMode>('katolicyzm')
  const [selectedCode, setSelectedCode] = useState<string | null>(null)
  const [tip, setTip] = useState<TooltipState | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  const powiatByCode = useMemo(() => new Map(religionPowiats.map((powiat) => [powiat.code, powiat])), [])
  const geometry = useMemo(() => (collection ? buildPolandPaths(collection) : null), [collection])
  const scrollRef = useCenteredScroll(Boolean(geometry))

  const paths = useMemo(() => {
    if (!geometry) return null
    return geometry.paths.map((item) => {
      const powiat = powiatByCode.get(item.code)
      if (!powiat) return null
      const selected = selectedCode === item.code
      const fill = mode === 'katolicyzm' ? catholicClass(powiat.catAns).color : minorityFill(powiat)
      const dark = mode === 'katolicyzm' && catholicClass(powiat.catAns).id === 'c1'
      return (
        <path
          key={item.code}
          d={item.d}
          className={`atlas-country atlas-powiat ${selected ? 'is-selected' : ''} ${dark ? 'is-dark' : ''}`}
          fill={fill}
          stroke={selected ? '#173f35' : undefined}
          strokeWidth={selected ? 1.8 : undefined}
          onClick={() => setSelectedCode(item.code)}
          onMouseMove={(event) => {
            if (!canHover()) return
            const rect = wrapRef.current?.getBoundingClientRect()
            if (!rect) return
            const lines =
              mode === 'katolicyzm'
                ? [
                    `Katolicy: ${fmt1(powiat.catAns)} odpowiadających`,
                    `${fmt1(powiat.catTot)} ogółu mieszkańców`,
                  ]
                : powiat.min
                  ? [`Największa mniejszość: ${cleanDenomination(powiat.min.lbl)}`, `${fmt1(powiat.min.p)} mieszkańców`]
                  : ['Brak danych o mniejszościach']
            setTip({ x: event.clientX - rect.left, y: event.clientY - rect.top, title: `${formatPowiatName(powiat.name)} · ${powiat.voiv}`, lines })
          }}
          onMouseLeave={() => setTip(null)}
        >
          <title>{`${formatPowiatName(powiat.name)} (${powiat.voiv}) — katolicy: ${fmt1(powiat.catAns)} odpowiadających`}</title>
        </path>
      )
    })
  }, [geometry, mode, powiatByCode, selectedCode])

  const markers = useMemo(() => {
    if (!geometry || mode !== 'mniejszosci') return null
    return RELIGION_MARKERS.map((marker) => {
      const point = geometry.projection(marker.coords)
      if (!point) return null
      const offset = MARKER_OFFSETS[marker.id] ?? { dx: 9, dy: -4, anchor: 'start' as const }
      return (
        <g key={marker.id} className="atlas-religion-marker">
          <circle cx={point[0]} cy={point[1]} r={5.5} fill="#173f35" stroke="#fbf8f1" strokeWidth={1.6} />
          <circle cx={point[0]} cy={point[1]} r={1.8} fill="#e7b46f" />
          <text x={point[0] + offset.dx} y={point[1] + offset.dy} textAnchor={offset.anchor}>
            {marker.place}
          </text>
          <title>{`${marker.place} — ${marker.title}: ${marker.text}`}</title>
        </g>
      )
    })
  }, [geometry, mode])

  if (error) return <ErrorCard />
  if (!collection || !geometry) return <LoadingCard message="Ładowanie mapy wyznaniowej…" />

  const selected = selectedCode ? (powiatByCode.get(selectedCode) ?? null) : null

  return (
    <>
      <div className="atlas-map-card atlas-map-card--religion">
        <div className="atlas-map-head atlas-map-head--religion">
          <div>
            <span className="atlas-map-kicker">Mapa Polski · 380 powiatów</span>
            <h3>Wyznania w Polsce</h3>
          </div>
          <div className="atlas-segmented" role="group" aria-label="Rodzaj mapy wyznaniowej">
            <button type="button" className={mode === 'katolicyzm' ? 'is-active' : ''} aria-pressed={mode === 'katolicyzm'} onClick={() => setMode('katolicyzm')}>
              Katolicyzm
            </button>
            <button type="button" className={mode === 'mniejszosci' ? 'is-active' : ''} aria-pressed={mode === 'mniejszosci'} onClick={() => setMode('mniejszosci')}>
              Mniejszości
            </button>
          </div>
        </div>
        <div className="atlas-map-scroll" ref={scrollRef}>
          <div className="atlas-map-wrap atlas-map-wrap--poland" ref={wrapRef}>
            <svg
              viewBox={`0 0 ${RELIGION_SIZE.width} ${RELIGION_SIZE.height}`}
              role="img"
              aria-label={
                mode === 'katolicyzm'
                  ? 'Mapa wyznaniowa Polski: odsetek katolików obrządku łacińskiego wśród osób odpowiadających na pytanie o wyznanie, według powiatów (NSP 2021).'
                  : 'Mapa wyznaniowa Polski: powiaty, w których największa mniejszość wyznaniowa stanowi co najmniej 1% mieszkańców.'
              }
            >
              <g className="atlas-countries">{paths}</g>
              {markers}
            </svg>
            <MapTooltip tip={tip} wrapRef={wrapRef} />
          </div>
        </div>
        <p className="atlas-map-note">
          {mode === 'katolicyzm'
            ? 'Kolor = odsetek katolików obrządku łacińskiego wśród osób, które odpowiedziały na pytanie o wyznanie (NSP 2021).'
            : 'Kolor = największa mniejszość wyznaniowa w powiecie, jeśli stanowi co najmniej 1% mieszkańców. Pozostałe powiaty są jasne.'}
        </p>
      </div>

      <aside className="atlas-info" aria-label="Informacje o mapie wyznaniowej Polski">
        <span className="eyebrow">Mapa wyznaniowa Polski</span>
        <h2>Wyznania w Polsce</h2>
        <div className="atlas-stat">
          <strong>{fmt1(religionNational.catholicPct)}</strong>
          <span>mieszkańców zadeklarowało przynależność do Kościoła rzymskokatolickiego (NSP 2021)</span>
        </div>
        <p className="atlas-description">
          Polska jest krajem z wyraźną dominacją katolicyzmu obrządku łacińskiego, ale mapa pokazuje duże różnice regionalne — od ponad 98% katolików wśród odpowiadających w powiecie wysokomazowieckim po niespełna 30% w powiecie hajnowskim, gdzie większość mieszkańców deklaruje prawosławie.
        </p>

        <div className="atlas-legend" aria-label="Legenda mapy">
          {mode === 'katolicyzm'
            ? RELIGION_CATHOLIC_CLASSES.map((item, index) => (
                <div className="atlas-legend-row" key={item.id}>
                  <span className="atlas-swatch" style={{ background: item.color }} aria-hidden="true" />
                  <div>
                    <strong>{item.range}</strong>
                    <span>{CLASS_COUNTS[index]} powiatów</span>
                  </div>
                </div>
              ))
            : [
                ...Object.entries(MINORITY_STYLES)
                  .filter(([key]) => MINORITY_COUNTS[key] > 0)
                  .map(([key, style]) => (
                    <div className="atlas-legend-row" key={key}>
                      <span className="atlas-swatch" style={{ background: style.color }} aria-hidden="true" />
                      <div>
                        <strong>{style.label}</strong>
                        <span>
                          {MINORITY_COUNTS[key]} {MINORITY_COUNTS[key] === 1 ? 'powiat' : 'powiaty'} z udziałem ≥ 1%
                        </span>
                      </div>
                    </div>
                  )),
                <div className="atlas-legend-row" key="neutral">
                  <span className="atlas-swatch" style={{ background: RELIGION_NEUTRAL }} aria-hidden="true" />
                  <div>
                    <strong>Pozostałe powiaty</strong>
                    <span>żadna mniejszość nie osiąga 1% mieszkańców</span>
                  </div>
                </div>,
              ]}
        </div>

        <div className="atlas-selected" aria-live="polite">
          {selected ? (
            <>
              <span className="atlas-selected-kicker">Wybrany powiat</span>
              <strong>{formatPowiatName(selected.name)}</strong>
              <span className="atlas-selected-status">{selected.voiv}</span>
              <div className="atlas-powiat-stats">
                <div>
                  <strong>{fmt2(selected.catAns)}</strong>
                  <span>katolików wśród odpowiadających</span>
                </div>
                <div>
                  <strong>{fmt1(selected.catTot)}</strong>
                  <span>katolików wśród ogółu mieszkańców</span>
                </div>
                <div>
                  <strong>{fmt1(selected.ans)}</strong>
                  <span>mieszkańców odpowiedziało na pytanie</span>
                </div>
              </div>
              {selected.top3.length > 0 ? (
                <div className="atlas-minorities">
                  <span className="atlas-minorities-title">Największe mniejszości wyznaniowe (% ogółu mieszkańców)</span>
                  {selected.top3.map((item) => (
                    <div className="atlas-minority-row" key={item.label}>
                      <div>
                        <span>{cleanDenomination(item.label)}</span>
                        <strong>{fmt1(item.pct)}</strong>
                      </div>
                      <span className="atlas-bar" aria-hidden="true">
                        <i style={{ width: `${Math.max(4, Math.min(100, (item.pct / selected.top3[0].pct) * 100))}%` }} />
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="atlas-selected-empty">W tym powiecie nie odnotowano mniejszości wyznaniowych w tablicy GUS.</p>
              )}
            </>
          ) : (
            <p className="atlas-selected-empty">Kliknij powiat na mapie, aby zobaczyć dokładne dane z NSP 2021.</p>
          )}
        </div>

        <ul className="atlas-facts">
          <li>
            <Check size={15} aria-hidden="true" />
            <span>
              {fmt1(religionNational.refusedPct)} mieszkańców nie odpowiedziało na pytanie o wyznanie, a {fmt1(religionNational.noReligionPct)} zadeklarowało brak przynależności do jakiegokolwiek wyznania.
            </span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>
              Największe mniejszości w całym kraju: prawosławie ({fmt2(religionNational.orthodoxPct)}), protestantyzm ({fmt2(religionNational.protestantPct)}), Świadkowie Jehowy ({fmt2(religionNational.witnessesPct)}), grekokatolicy ({fmt2(religionNational.greekCatholicPct)}).
            </span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>Prawosławie dominuje w powiecie hajnowskim; najwięcej ewangelików jest na Śląsku Cieszyńskim, grekokatolików — na Warmii i Mazurach, a mariawitów — w okolicach Płocka i Łodzi.</span>
          </li>
        </ul>

        <p className="atlas-source">{religionNational.source}. Wartości dotyczą całej ludności (także osób, które nie odpowiedziały na pytanie).</p>
      </aside>

      <div className="atlas-places">
        <h3>
          <MapPin size={17} aria-hidden="true" /> Gdzie szukać mniejszości wyznaniowych?
        </h3>
        <div className="atlas-places-grid">
          {RELIGION_MARKERS.map((marker) => (
            <div className="atlas-place" key={marker.id}>
              <strong>{marker.place}</strong>
              <span className="atlas-place-sub">{marker.title}</span>
              <p>{marker.text}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Mapa instytucji                                                   */
/* ------------------------------------------------------------------ */

const OFF_MAP_CITY = INSTITUTION_CITIES.find((city) => city.offMap)

function InstitutionsMapView() {
  const { data: topo, error } = useGeoData<WorldTopology>(worldTopoUrl)
  const [selectedId, setSelectedId] = useState('bruksela')
  const [tip, setTip] = useState<TooltipState | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  const geometry = useMemo(() => (topo ? buildWorldGeometry(topo, 'institutions') : null), [topo])
  const scrollRef = useCenteredScroll(Boolean(geometry))
  const onMapCities = useMemo(() => INSTITUTION_CITIES.filter((city) => !city.offMap), [])
  const selectedCity = INSTITUTION_CITIES.find((city) => city.id === selectedId) ?? INSTITUTION_CITIES[0]

  const paths = useMemo(() => {
    if (!geometry) return null
    return geometry.regions.map((region) => (
      <path key={region.uid} d={region.d} className="atlas-country atlas-country--static" fill={NON_MEMBER_FILL}>
        <title>{region.name}</title>
      </path>
    ))
  }, [geometry])

  const pins = useMemo(() => {
    if (!geometry) return null
    const items = onMapCities
      .map((city) => ({ city, point: geometry.projection(city.coords) }))
      .filter((item): item is { city: InstitutionCity; point: [number, number] } => Boolean(item.point))
      .sort((a, b) => Number(a.city.id === selectedId) - Number(b.city.id === selectedId))
    return items.map(({ city, point }) => {
      const index = onMapCities.findIndex((item) => item.id === city.id) + 1
      const active = city.id === selectedId
      const [x, y] = point
      return (
        <g
          key={city.id}
          className={`atlas-pin-group ${active ? 'is-active' : ''}`}
          onClick={() => setSelectedId(city.id)}
          onMouseMove={(event: ReactMouseEvent<SVGGElement>) => {
            if (!canHover()) return
            const rect = wrapRef.current?.getBoundingClientRect()
            if (!rect) return
            setTip({
              x: event.clientX - rect.left,
              y: event.clientY - rect.top,
              title: `${index}. ${city.city}`,
              lines: [city.country, `${city.institutions.length} ${city.institutions.length === 1 ? 'instytucja' : 'instytucje'}`],
            })
          }}
          onMouseLeave={() => setTip(null)}
        >
          <circle cx={x} cy={y} r={15} fill="transparent" />
          <circle cx={x} cy={y} r={active ? 10.5 : 8.5} className="atlas-pin" />
          <text x={x} y={y + 3.6} textAnchor="middle" className="atlas-pin-number">
            {index}
          </text>
          <text x={x + city.label.dx} y={y + city.label.dy} textAnchor={city.label.anchor} className="atlas-pin-label">
            {city.city}
          </text>
          <title>{`${index}. ${city.city} (${city.country}) — ${city.institutions.map((item) => item.name).join(', ')}`}</title>
        </g>
      )
    })
  }, [geometry, onMapCities, selectedId, wrapRef])

  if (error) return <ErrorCard />
  if (!topo || !geometry) return <LoadingCard message="Ładowanie mapy instytucji…" />

  return (
    <>
      <div className="atlas-map-card">
        <div className="atlas-map-head">
          <div>
            <span className="atlas-map-kicker">Europa · instytucje międzynarodowe</span>
            <h3>Gdzie mieszczą się instytucje?</h3>
          </div>
          <span className="atlas-map-hint">
            <MapPin size={13} aria-hidden="true" /> Kliknij numer lub miasto
          </span>
        </div>
        <div className="atlas-map-scroll" ref={scrollRef}>
          <div className="atlas-map-wrap atlas-map-wrap--institutions" ref={wrapRef}>
            <svg
              viewBox={`0 0 ${geometry.width} ${geometry.height}`}
              role="img"
              aria-label="Mapa Europy z najważniejszymi siedzibami instytucji międzynarodowych: Bruksela, Haga, Mons, Strasburg, Luksemburg, Frankfurt, Genewa, Wiedeń, Paryż, Rzym."
            >
              <g className="atlas-countries">{paths}</g>
              {pins}
            </svg>
            <MapTooltip tip={tip} wrapRef={wrapRef} />
          </div>
        </div>
        <div className="atlas-city-chips" role="group" aria-label="Wybierz miasto">
          {onMapCities.map((city, index) => (
            <button
              key={city.id}
              type="button"
              className={`atlas-city-chip ${city.id === selectedId ? 'is-active' : ''}`}
              aria-pressed={city.id === selectedId}
              onClick={() => setSelectedId(city.id)}
            >
              <span className="atlas-city-number">{index + 1}</span>
              {city.city}
            </button>
          ))}
          {OFF_MAP_CITY && (
            <button
              type="button"
              className={`atlas-city-chip atlas-city-chip--off ${OFF_MAP_CITY.id === selectedId ? 'is-active' : ''}`}
              aria-pressed={OFF_MAP_CITY.id === selectedId}
              onClick={() => setSelectedId(OFF_MAP_CITY.id)}
            >
              <span className="atlas-city-number">+</span>
              {OFF_MAP_CITY.city} <small>poza mapą</small>
            </button>
          )}
        </div>
      </div>

      <aside className="atlas-info" aria-label="Informacje o siedzibach instytucji">
        <span className="eyebrow">Mapa instytucji</span>
        <h2>Gdzie są najważniejsze instytucje?</h2>
        <div className="atlas-stat">
          <strong>10 miast</strong>
          <span>na mapie Europy + Nowy Jork poza mapą</span>
        </div>
        <p className="atlas-description">
          Siedziby organizacji międzynarodowych skupiają się w kilku miastach Europy. Kliknij numer na mapie lub nazwę miasta, aby zobaczyć, jakie instytucje tam działają.
        </p>

        <div className="atlas-selected atlas-selected--city" aria-live="polite">
          <span className="atlas-selected-kicker">
            {selectedCity.offMap ? 'Poza mapą Europy' : 'Wybrane miasto'}
          </span>
          <strong>{selectedCity.city}</strong>
          <span className="atlas-selected-status">{selectedCity.country}</span>
          <div className="atlas-institutions">
            {selectedCity.institutions.map((item) => (
              <div className="atlas-institution" key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.note}</span>
              </div>
            ))}
          </div>
        </div>

        <ul className="atlas-facts">
          <li>
            <Check size={15} aria-hidden="true" />
            <span>Bruksela to jednocześnie centrum decyzyjne Unii Europejskiej i siedziba kwatery głównej NATO.</span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>W Hadze działają Międzynarodowy Trybunał Sprawiedliwości (organ ONZ) i Międzynarodowy Trybunał Karny (niezależny od ONZ).</span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>Parlament Europejski ma dwie siedziby: oficjalną w Strasburgu i roboczą w Brukseli; sekretariat znajduje się w Luksemburgu.</span>
          </li>
        </ul>

        <p className="atlas-callout">
          <Info size={15} aria-hidden="true" /> Siedziba główna ONZ znajduje się w Nowym Jorku — wybierz ją na liście miast, aby zobaczyć szczegóły.
        </p>
      </aside>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Mapa języków pomocniczych w Polsce                                */
/* ------------------------------------------------------------------ */

const AUX_COUNTS = auxLanguageCounts()

function gminyWord(count: number): string {
  if (count === 1) return 'gmina'
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'gminy'
  return 'gmin'
}

function powiatyWord(count: number): string {
  if (count === 1) return 'powiat'
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'powiaty'
  return 'powiatów'
}

function formatDatePl(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function LanguagesMapView() {
  const { data: collection, error } = useGeoData<PowiatCollection>(powiatyUrl)
  const [selectedCode, setSelectedCode] = useState<string | null>(null)
  const [tip, setTip] = useState<TooltipState | null>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const scrollRef = useCenteredScroll(Boolean(collection))
  const powiatByCode = useMemo(() => new Map(religionPowiats.map((powiat) => [powiat.code, powiat])), [])
  const geometry = useMemo(() => (collection ? buildPolandPaths(collection) : null), [collection])

  const paths = useMemo(() => {
    if (!geometry) return null
    return geometry.paths.map((item) => {
      const info = AUX_POWIAT_BY_CODE.get(item.code) ?? null
      const powiat = powiatByCode.get(item.code)
      const selected = selectedCode === item.code
      const language = info ? AUX_LANGUAGES[info.gminas[0].language] : null
      const fill = language ? language.color : RELIGION_NEUTRAL
      const titleName = info ? `powiat ${info.name}` : powiat ? formatPowiatName(powiat.name) : 'powiat'
      const voiv = info?.voiv ?? powiat?.voiv ?? ''
      return (
        <path
          key={item.code}
          d={item.d}
          className={`atlas-country atlas-powiat ${selected ? 'is-selected' : ''}`}
          fill={fill}
          stroke={selected ? '#173f35' : undefined}
          strokeWidth={selected ? 1.8 : undefined}
          onClick={() => setSelectedCode(item.code)}
          onMouseMove={(event) => {
            if (!canHover()) return
            const rect = wrapRef.current?.getBoundingClientRect()
            if (!rect) return
            const lines =
              info && language
                ? [`Język ${language.adjective} — ${info.gminas.length} ${gminyWord(info.gminas.length)}`, info.gminas.map((gmina) => gmina.name).join(', ')]
                : ['Brak języka pomocniczego']
            setTip({ x: event.clientX - rect.left, y: event.clientY - rect.top, title: `${titleName} · ${voiv}`, lines })
          }}
          onMouseLeave={() => setTip(null)}
        >
          <title>{`${titleName} (${voiv}) — ${info && language ? `język ${language.adjective}, ${info.gminas.length} ${gminyWord(info.gminas.length)}` : 'brak języka pomocniczego'}`}</title>
        </path>
      )
    })
  }, [geometry, powiatByCode, selectedCode])

  if (error) return <ErrorCard />
  if (!collection || !geometry) return <LoadingCard message="Ładowanie mapy języków pomocniczych…" />

  const selectedInfo = selectedCode ? (AUX_POWIAT_BY_CODE.get(selectedCode) ?? null) : null
  const selectedPowiat = selectedCode ? (powiatByCode.get(selectedCode) ?? null) : null
  const selectedLanguage = selectedInfo ? AUX_LANGUAGES[selectedInfo.gminas[0].language] : null
  const selectedName = selectedInfo ? `powiat ${selectedInfo.name}` : selectedPowiat ? formatPowiatName(selectedPowiat.name) : ''
  const selectedVoiv = selectedInfo?.voiv ?? selectedPowiat?.voiv ?? ''

  return (
    <>
      <div className="atlas-map-card">
        <div className="atlas-map-head">
          <div>
            <span className="atlas-map-kicker">
              Mapa Polski · {AUX_GMINA_COUNT} gminy w {AUX_POWIATY.length} powiatach
            </span>
            <h3>Języki pomocnicze</h3>
          </div>
          <span className="atlas-map-hint">
            <MapPin size={13} aria-hidden="true" /> Kliknij powiat na mapie
          </span>
        </div>
        <div className="atlas-map-scroll" ref={scrollRef}>
          <div className="atlas-map-wrap atlas-map-wrap--poland" ref={wrapRef}>
            <svg
              viewBox={`0 0 ${RELIGION_SIZE.width} ${RELIGION_SIZE.height}`}
              role="img"
              aria-label="Mapa Polski: powiaty, w których w co najmniej jednej gminie wprowadzono język pomocniczy (białoruski, kaszubski, litewski lub niemiecki)."
            >
              <g className="atlas-countries">{paths}</g>
            </svg>
            <MapTooltip tip={tip} wrapRef={wrapRef} />
          </div>
        </div>
        <p className="atlas-map-note">
          Kolor = język pomocniczy wprowadzony w co najmniej jednej gminie powiatu ({AUX_GMINA_COUNT} gminy w {AUX_POWIATY.length} powiatach). Kliknij powiat, aby zobaczyć listę gmin i daty wpisu do rejestru.
        </p>
      </div>

      <aside className="atlas-info" aria-label="Informacje o mapie języków pomocniczych">
        <span className="eyebrow">Mapa językowa Polski</span>
        <h2>Języki pomocnicze w Polsce</h2>
        <div className="atlas-stat">
          <strong>{AUX_GMINA_COUNT} gminy</strong>
          <span>w {AUX_POWIATY.length} powiatach — tylko 4 języki: białoruski, kaszubski, litewski i niemiecki</span>
        </div>
        <p className="atlas-description">
          Język pomocniczy to język mniejszości narodowej, etnicznej lub język regionalny, który może być używany obok języka polskiego w kontaktach z organami gminy. Gmina może go wprowadzić, gdy co najmniej 20% jej mieszkańców należy do mniejszości lub posługuje się językiem regionalnym, i po wpisaniu do Urzędowego Rejestru Gmin.
        </p>

        <div className="atlas-legend" aria-label="Legenda mapy">
          {AUX_LANGUAGE_ORDER.map((key) => {
            const language = AUX_LANGUAGES[key]
            const gminas = AUX_COUNTS.gminas[key]
            const powiats = AUX_COUNTS.powiats[key]
            return (
              <div className="atlas-legend-row" key={key}>
                <span className="atlas-swatch" style={{ background: language.color }} aria-hidden="true" />
                <div>
                  <strong>{language.name}</strong>
                  <span>
                    {gminas} {gminyWord(gminas)} · {powiats} {powiatyWord(powiats)} — {language.note}
                  </span>
                </div>
              </div>
            )
          })}
          <div className="atlas-legend-row" key="neutral">
            <span className="atlas-swatch" style={{ background: RELIGION_NEUTRAL }} aria-hidden="true" />
            <div>
              <strong>Pozostałe powiaty</strong>
              <span>brak języka pomocniczego w gminach</span>
            </div>
          </div>
        </div>

        <div className="atlas-selected" aria-live="polite">
          {selectedInfo && selectedLanguage ? (
            <>
              <span className="atlas-selected-kicker">Wybrany powiat</span>
              <strong>{selectedName}</strong>
              <span className="atlas-selected-status">{selectedVoiv}</span>
              <span className="atlas-lang-pill">
                <span className="atlas-chip-dot" style={{ background: selectedLanguage.color }} aria-hidden="true" />
                Język {selectedLanguage.adjective} · {selectedInfo.gminas.length} {gminyWord(selectedInfo.gminas.length)}
              </span>
              <div className="atlas-gminy">
                {selectedInfo.gminas.map((gmina) => (
                  <div className="atlas-gmina" key={gmina.name}>
                    <strong>{gmina.name}</strong>
                    <span>od {formatDatePl(gmina.since)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : selectedPowiat ? (
            <>
              <span className="atlas-selected-kicker">Wybrany powiat</span>
              <strong>{selectedName}</strong>
              <span className="atlas-selected-status">{selectedVoiv}</span>
              <p>Brak języka pomocniczego — żadna gmina w tym powiecie nie jest wpisana do Urzędowego Rejestru Gmin.</p>
            </>
          ) : (
            <p className="atlas-selected-empty">Kliknij powiat na mapie lub wybierz z listy poniżej, aby zobaczyć gminy z językiem pomocniczym i daty wpisu do rejestru.</p>
          )}
        </div>

        <ul className="atlas-facts">
          <li>
            <Check size={15} aria-hidden="true" />
            <span>Warunek: co najmniej 20% mieszkańców gminy musi należeć do mniejszości narodowej lub etnicznej albo posługiwać się językiem regionalnym (kaszubskim).</span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>Gminę wpisuje się do Urzędowego Rejestru Gmin prowadzonego przez MSWiA; od tej chwili język pomocniczy może być używany np. w urzędzie gminy, a na wniosek mieszkańców — także w dodatkowych nazwach miejscowości.</span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>Najwięcej gmin ma język niemiecki — 22 gminy w 7 powiatach woj. opolskiego (mniejszość niemiecka).</span>
          </li>
          <li>
            <Check size={15} aria-hidden="true" />
            <span>Białoruski: 5 gmin w powiatach hajnowskim i bielskim; kaszubski: 5 gmin w powiatach kartuskim, wejherowskim i bytowskim; litewski: tylko gmina Puńsk w powiecie sejneńskim.</span>
          </li>
        </ul>

        <details className="atlas-members">
          <summary>
            <span className="atlas-members-icon" aria-hidden="true">
              <Plus size={13} strokeWidth={2.8} className="atlas-icon-plus" />
              <Minus size={13} strokeWidth={2.8} className="atlas-icon-minus" />
            </span>
            Lista powiatów <span className="atlas-members-count">{AUX_POWIATY.length}</span>
          </summary>
          <div className="atlas-member-list">
            {AUX_POWIATY.map((powiat) => {
              const language = AUX_LANGUAGES[powiat.gminas[0].language]
              const active = selectedCode === powiat.code
              return (
                <button
                  key={powiat.code}
                  type="button"
                  className={`atlas-member-chip ${active ? 'is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setSelectedCode(powiat.code)}
                >
                  <span className="atlas-chip-dot" style={{ background: language.color }} aria-hidden="true" />
                  powiat {powiat.name}
                </button>
              )
            })}
          </div>
        </details>

        <p className="atlas-source">
          Źródło: MSWiA — Urzędowy Rejestr Gmin, w których jest używany język pomocniczy (stan na 16 kwietnia 2021 r.; liczba gmin bez zmian na 22 maja 2025 r. — dane CKE). Podstawa: ustawa z 6 stycznia 2005 r. o mniejszościach narodowych i etnicznych oraz o języku regionalnym.
        </p>
      </aside>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Eksport widoku aktywnej mapy                                      */
/* ------------------------------------------------------------------ */

export function AtlasMapView({ active }: { active: AtlasMapId }) {
  if (active === 'wyznania') return <ReligionMapView />
  if (active === 'jezyki') return <LanguagesMapView />
  if (active === 'instytucje') return <InstitutionsMapView />
  return <OrgMapView org={ORG_MAPS[active]} />
}
