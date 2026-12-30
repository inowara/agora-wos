import { useState, type KeyboardEvent } from 'react'
import { Church, Flag, Globe, Handshake, Landmark, Languages, Map as MapIcon, MapPin, Scale, Shield, Users, Check, ExternalLink } from 'lucide-react'
import { AtlasMapView } from '../components/AtlasMap'
import { useDocumentTitle } from '../components/ui'
import {
  ACCESSION_EVENTS,
  ATLAS_SOURCES,
  CURRENT_LEADERS,
  MAP_ORDER,
  PEOPLE,
  type AccessionEvent,
  type AtlasMapId,
  type Person,
} from '../data/atlas'

const TAB_META: Record<AtlasMapId, { label: string; short: string; icon: typeof MapIcon; group: 'Polska' | 'Organizacje' | 'Instytucje' }> = {
  wyznania: { label: 'Wyznania w Polsce', short: 'Wyznania', icon: Church, group: 'Polska' },
  jezyki: { label: 'Języki pomocnicze', short: 'Języki', icon: Languages, group: 'Polska' },
  ue: { label: 'Unia Europejska', short: 'UE', icon: Flag, group: 'Organizacje' },
  nato: { label: 'NATO', short: 'NATO', icon: Shield, group: 'Organizacje' },
  obwe: { label: 'OBWE', short: 'OBWE', icon: Handshake, group: 'Organizacje' },
  onz: { label: 'ONZ', short: 'ONZ', icon: Globe, group: 'Organizacje' },
  'rb-onz': { label: 'Rada Bezpieczeństwa ONZ', short: 'RB ONZ', icon: Scale, group: 'Organizacje' },
  instytucje: { label: 'Instytucje', short: 'Instytucje', icon: Landmark, group: 'Instytucje' },
}

function PhotoCredit({ person }: { person: Person }) {
  return (
    <a className="atlas-credit" href={person.photoSource} target="_blank" rel="noreferrer">
      Fot. {person.photoCredit} · {person.photoLicense}
    </a>
  )
}

function LeaderCard({ person }: { person: Person }) {
  return (
    <article className="atlas-person">
      <div className="atlas-person-photo">
        <img src={person.photo} alt={person.photoAlt} loading="lazy" style={{ objectPosition: person.photoPosition }} />
      </div>
      <div className="atlas-person-body">
        <span className="atlas-person-role">{person.role}</span>
        <h3>{person.name}</h3>
        <span className="atlas-person-period">{person.period}</span>
        <p className="atlas-person-bio">{person.bio}</p>
        <ul className="atlas-person-facts">
          {person.facts.map((fact) => (
            <li key={fact}>
              <Check size={14} aria-hidden="true" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
        <PhotoCredit person={person} />
      </div>
    </article>
  )
}

function HistoryBlock({ event }: { event: AccessionEvent }) {
  return (
    <article className={`atlas-event atlas-event--${event.id}`}>
      <header className="atlas-event-head">
        <div className="atlas-event-title">
          <span className={`atlas-event-badge atlas-event-badge--${event.id}`}>{event.badge}</span>
          <span className="atlas-event-date">{event.date}</span>
          <h3>{event.title}</h3>
          <p>{event.lead}</p>
        </div>
        <ul className="atlas-event-facts">
          {event.facts.map((fact) => (
            <li key={fact}>
              <Check size={14} aria-hidden="true" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </header>
      <div className={`atlas-event-people atlas-event-people--${event.leaderIds.length}`}>
        {event.leaderIds.map((id) => {
          const person = PEOPLE[id]
          if (!person) return null
          return (
            <article className="atlas-mini-person" key={`${event.id}-${id}`}>
              <div className="atlas-mini-photo">
                <img src={person.photo} alt={person.photoAlt} loading="lazy" style={{ objectPosition: person.photoPosition }} />
              </div>
              <div className="atlas-mini-body">
                <span className="atlas-person-role">{person.role}</span>
                <h4>{person.name}</h4>
                <span className="atlas-person-period">{person.period}</span>
                <p>{person.bio}</p>
                <PhotoCredit person={person} />
              </div>
            </article>
          )
        })}
      </div>
    </article>
  )
}

export function AtlasPage() {
  useDocumentTitle('Atlas')
  const [active, setActive] = useState<AtlasMapId>('wyznania')

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    const currentIndex = MAP_ORDER.indexOf(active)
    let nextIndex = currentIndex
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % MAP_ORDER.length
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + MAP_ORDER.length) % MAP_ORDER.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = MAP_ORDER.length - 1
    const nextId = MAP_ORDER[nextIndex]
    setActive(nextId)
    document.getElementById(`atlas-tab-${nextId}`)?.focus()
  }

  return (
    <div className="page atlas-page">
      <header className="exam-hero atlas-hero">
        <div className="exam-hero-copy">
          <span className="eyebrow eyebrow--light">Atlas WOS · mapy, instytucje, ludzie</span>
          <h1>
            Świat i Polska <em>na jednej stronie.</em>
          </h1>
          <p>
            Interaktywne mapy do powtórki przed maturą: wyznania i języki pomocnicze w Polsce, państwa należące do najważniejszych organizacji międzynarodowych, siedziby instytucji oraz sylwetki ludzi, którzy rządzili Polską wczoraj i rządzą dziś.
          </p>
          <div className="exam-hero-tags">
            <span>
              <MapIcon size={14} aria-hidden="true" /> 8 map interaktywnych
            </span>
            <span>
              <Users size={14} aria-hidden="true" /> 8 sylwetek polityków
            </span>
            <span>
              <Globe size={14} aria-hidden="true" /> dane: grudzień 2026 r.
            </span>
          </div>
        </div>
        <div className="exam-hero-mark atlas-hero-mark" aria-hidden="true">
          <span>Atlas</span>
          <small>matura 2027</small>
        </div>
      </header>

      <section className="atlas-panel" aria-labelledby="atlas-maps-title">
        <div className="atlas-panel-head">
          <div>
            <span className="eyebrow">Mapy interaktywne</span>
            <h2 id="atlas-maps-title">Wybierz mapę</h2>
          </div>
          <p className="atlas-hint">Najedź kursorem lub stuknij państwo czy powiat, aby zobaczyć szczegóły. Na telefonie mapę można przesuwać w poziomie.</p>
        </div>

        <div className="atlas-tabs" role="tablist" aria-label="Mapy w atlasie">
          {MAP_ORDER.map((id) => {
            const meta = TAB_META[id]
            const Icon = meta.icon
            const selected = active === id
            return (
              <button
                key={id}
                id={`atlas-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="atlas-map-panel"
                tabIndex={selected ? 0 : -1}
                className={`atlas-tab atlas-tab--${meta.group.toLowerCase()} ${selected ? 'is-active' : ''}`}
                onClick={() => setActive(id)}
                onKeyDown={onTabKeyDown}
              >
                <Icon size={17} aria-hidden="true" />
                <span className="atlas-tab-label">{meta.label}</span>
                <span className="atlas-tab-short">{meta.short}</span>
              </button>
            )
          })}
        </div>

        <div className="atlas-stage" id="atlas-map-panel" role="tabpanel" aria-labelledby={`atlas-tab-${active}`}>
          <AtlasMapView active={active} />
        </div>
      </section>

      <section className="atlas-section" aria-labelledby="atlas-leaders-title">
        <div className="atlas-section-head">
          <div>
            <span className="eyebrow">Ludzie władzy</span>
            <h2 id="atlas-leaders-title">Kto dziś rządzi Polską?</h2>
          </div>
          <p>
            Prezydent RP, Prezes Rady Ministrów oraz marszałkowie Sejmu i Senatu — cztery najważniejsze osoby w państwie. Stan na grudzień 2026 r.
          </p>
        </div>
        <div className="atlas-leaders">
          {CURRENT_LEADERS.map((person) => (
            <LeaderCard person={person} key={person.id} />
          ))}
        </div>
      </section>

      <section className="atlas-section" aria-labelledby="atlas-history-title">
        <div className="atlas-section-head">
          <div>
            <span className="eyebrow">Historia najnowsza</span>
            <h2 id="atlas-history-title">Kto rządził, gdy Polska wchodziła do NATO i UE?</h2>
          </div>
          <p>
            Prezydent i premierzy pełniący urząd w przełomowych latach 1999 i 2004. Zwróć uwagę, że w 2004 r. premier zmienił się dzień po akcesji — dlatego w tabeli są dwie osoby.
          </p>
        </div>
        <div className="atlas-events">
          {ACCESSION_EVENTS.map((event) => (
            <HistoryBlock event={event} key={event.id} />
          ))}
        </div>
      </section>

      <footer className="atlas-footer">
        <div>
          <h3>Źródła i uwagi</h3>
          <ul>
            {ATLAS_SOURCES.map((source) => (
              <li key={source}>{source}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Zdjęcia</h3>
          <p>
            Zdjęcia pochodzą z Wikimedia Commons i są używane na podstawie podanych licencji (domena publiczna, CC BY, CC BY-SA oraz licencja Parlamentu Europejskiego). Autor i licencja znajdują się pod każdym zdjęciem.
          </p>
          <p className="atlas-footer-note">
            <MapPin size={13} aria-hidden="true" /> Dane o członkostwie i instytucjach: stan na grudzień 2026 r. Przed egzaminem sprawdź najnowsze komunikaty.
          </p>
        </div>
        <a className="atlas-footer-link" href="https://www.sejm.gov.pl" target="_blank" rel="noreferrer">
          Sejm RP <ExternalLink size={12} aria-hidden="true" />
        </a>
      </footer>
    </div>
  )
}
