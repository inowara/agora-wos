import { useEffect, useRef, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ClipboardList, Flame, GraduationCap, Home, Layers, Library, Map as MapIcon } from 'lucide-react'
import { flashcards, allLessons, sections, totalLessons } from '../data'
import { useProgress } from '../context/ProgressContext'
import { LogoMark, ProgressRing } from './ui'

const navItems = [
  { to: '/', label: 'Pulpit', icon: Home, end: true },
  { to: '/dzialy', label: 'Działy', icon: Library, end: false },
  { to: '/fiszki', label: 'Fiszki', icon: Layers, end: false },
  { to: '/atlas', label: 'Atlas', icon: MapIcon, end: false },
  { to: '/zadania', label: 'Zadania', icon: ClipboardList, end: false },
  { to: '/egzamin', label: 'O egzaminie', icon: GraduationCap, end: false },
]

function SidebarContent() {
  const { completedSet, state, streak } = useProgress()
  const done = allLessons.filter((lesson) => completedSet.has(lesson.id)).length
  const percent = totalLessons ? Math.round((done / totalLessons) * 100) : 0
  const known = flashcards.filter((card) => state.cardStatus[card.id] === 'known').length

  return (
    <>
      <NavLink to="/" className="brand" aria-label="Agora — strona główna">
        <LogoMark size={42} />
        <span className="brand-text">
          <span className="brand-name">Agora</span>
          <span className="brand-sub">matura z WOS-u</span>
        </span>
      </NavLink>

      <nav className="side-nav" aria-label="Nawigacja główna">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `side-link ${isActive ? 'is-active' : ''}`}
            >
              <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="side-spacer" />

      <section className="side-progress" aria-label="Twój postęp">
        <div className="side-progress-head">
          <span className="eyebrow eyebrow--light">Twój postęp</span>
          {streak > 0 && (
            <span className="streak-chip" title="Dni nauki z rzędu">
              <Flame size={13} aria-hidden="true" /> {streak}
            </span>
          )}
        </div>
        <div className="side-progress-row">
          <ProgressRing value={percent} size={68} stroke={6} color="#E0A45C" track="rgba(255,255,255,0.14)">
            <span className="side-ring-value">{percent}%</span>
          </ProgressRing>
          <div className="side-progress-copy">
            <strong>
              {done} z {totalLessons} lekcji
            </strong>
            <span>{known} z {flashcards.length} fiszek opanowanych</span>
          </div>
        </div>
        <div className="side-source">
          <span>Dz.U. 2024 poz. 1019</span>
          <span>CKE · Informator 2024</span>
        </div>
      </section>
    </>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation()
  const { completedSet, state } = useProgress()
  const done = allLessons.filter((lesson) => completedSet.has(lesson.id)).length
  const percent = totalLessons ? Math.round((done / totalLessons) * 100) : 0
  const known = flashcards.filter((card) => state.cardStatus[card.id] === 'known').length
  // GitHub Pages przekierowuje /dzial/III na /dzial/III/ (katalog z index.html), więc ukośnik na końcu jest opcjonalny.
  const sectionMatch = location.pathname.match(/^\/dzial\/([IVX]+)\/?$/)
  const sectionIndex = sectionMatch ? sections.findIndex((section) => section.id === sectionMatch[1]) : -1
  const previousSectionIndex = useRef<number | null>(null)
  const direction =
    sectionIndex >= 0 && previousSectionIndex.current !== null && previousSectionIndex.current >= 0 && sectionIndex !== previousSectionIndex.current
      ? sectionIndex > previousSectionIndex.current
        ? 'forward'
        : 'back'
      : 'flat'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  useEffect(() => {
    previousSectionIndex.current = sectionIndex >= 0 ? sectionIndex : null
  }, [sectionIndex])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Przejdź do treści
      </a>
      <aside className="sidebar">
        <SidebarContent />
      </aside>

      <header className="mobile-bar">
        <NavLink to="/" className="brand brand--mobile" aria-label="Agora — strona główna">
          <LogoMark size={34} />
          <span className="brand-text">
            <span className="brand-name">Agora</span>
            <span className="brand-sub">matura z WOS-u</span>
          </span>
        </NavLink>
        <span className="mobile-progress-pill">{done}/{totalLessons} lekcji</span>
      </header>

      <main className="shell-main" id="main-content" tabIndex={-1}>
        <div className={`route-stage route-stage--${direction}`} key={location.pathname}>
          {children}
        </div>
      </main>

      <nav className="mobile-nav" aria-label="Nawigacja mobilna">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `mobile-link ${isActive ? 'is-active' : ''}`}>
              <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
              <span>{item.label === 'O egzaminie' ? 'Egzamin' : item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <span className="sr-only" aria-live="polite">
        Ukończono {done} z {totalLessons} lekcji, {known} fiszek opanowanych, postęp {percent}%.
      </span>
    </div>
  )
}