import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, Layers, Play } from 'lucide-react'
import { getLessonCards, getSectionCards, sectionById, sectionProgress, sections } from '../data'
import { useProgress } from '../context/ProgressContext'
import { ProgressBar, ProgressRing, SectionIcon, useDocumentTitle } from '../components/ui'

export function SectionPage() {
  const { sectionId } = useParams()
  const section = sectionId ? sectionById.get(sectionId as typeof sections[number]['id']) : undefined
  useDocumentTitle(section ? `Dział ${section.id} · ${section.title}` : 'Dział nie znaleziony')
  const { completedSet } = useProgress()

  if (!section) {
    return (
      <div className="page">
        <div className="empty-state">
          <span className="eyebrow">404</span>
          <h1>Nie znaleziono takiego działu</h1>
          <p>Wróć do listy działów i wybierz jeden z piętnastu obszarów materiału.</p>
          <Link to="/dzialy" className="btn btn--primary">
            <ArrowLeft size={16} aria-hidden="true" /> Wszystkie działy
          </Link>
        </div>
      </div>
    )
  }

  const progress = sectionProgress(section, completedSet)
  const isDone = progress.percent === 100
  const nextLesson = section.lessons.find((lesson) => !completedSet.has(lesson.id)) ?? section.lessons[0]
  const sectionCards = getSectionCards(section.id)
  const sectionIndex = sections.findIndex((item) => item.id === section.id)
  const previousSection = sections[sectionIndex - 1]
  const nextSection = sections[sectionIndex + 1]
  const style = { ['--accent' as string]: section.accent, ['--soft' as string]: section.soft }

  return (
    <div className="page section-page" style={style}>
      <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
        <Link to="/dzialy">Działy</Link>
        <span>/</span>
        <span>Dział {section.id}</span>
      </nav>

      <header className="section-hero">
        <div className="section-hero-watermark" aria-hidden="true">
          {section.id}
        </div>
        <div className="section-hero-copy">
          <span className="section-hero-icon">
            <SectionIcon icon={section.icon} size={25} />
          </span>
          <span className="eyebrow">
            Dział {section.id} · {sectionIndex + 1} z {sections.length}
          </span>
          <h1>{section.title}</h1>
          <p>{section.description}</p>
          <div className="section-hero-meta">
            <span>
              <Clock size={15} aria-hidden="true" /> {section.lessons.length} lekcji
            </span>
            <span>
              <Layers size={15} aria-hidden="true" /> {sectionCards.length} fiszek
            </span>
            <span>
              <Check size={15} aria-hidden="true" /> {progress.done} ukończonych
            </span>
          </div>
          <div className="section-hero-actions">
            <Link to={`/lekcja/${nextLesson.id}`} className="btn btn--primary">
              <Play size={16} fill="currentColor" aria-hidden="true" />
              {progress.done === 0 ? 'Rozpocznij dział' : isDone ? 'Powtórz pierwszą lekcję' : 'Kontynuuj dział'}
            </Link>
            <Link to={`/fiszki?dzial=${section.id}`} className="btn btn--outline">
              <Layers size={16} aria-hidden="true" /> Fiszki z działu
            </Link>
          </div>
        </div>
        <div className="section-hero-progress">
          <ProgressRing value={progress.percent} size={152} stroke={10} color={section.accent} track="rgba(29,36,32,0.09)">
            <span className="section-ring-value">{progress.percent}%</span>
            <span className="section-ring-caption">
              {progress.done}/{progress.total} lekcji
            </span>
          </ProgressRing>
          <ProgressBar value={progress.percent} color={section.accent} height={6} />
        </div>
      </header>

      <section className="lesson-list-block">
        <div className="section-heading-row">
          <div>
            <span className="eyebrow">Materiał działu</span>
            <h2>Lekcje w kolejności podstawy programowej</h2>
          </div>
          <span className="count-chip">{section.lessons.length} lekcji</span>
        </div>

        <div className="lesson-list">
          {section.lessons.map((lesson, index) => {
            const done = completedSet.has(lesson.id)
            const cards = getLessonCards(lesson.id).length
            return (
              <Link key={lesson.id} to={`/lekcja/${lesson.id}`} className={`lesson-row ${done ? 'is-done' : ''}`} style={{ ['--i' as string]: Math.min(index, 9) }}>
                <span className="lesson-row-num">{String(lesson.sectionOrder).padStart(2, '0')}</span>
                <span className="lesson-row-status" aria-hidden="true">
                  {done ? <Check size={15} /> : <span />}
                </span>
                <span className="lesson-row-main">
                  <span className="lesson-row-code">Wymaganie {lesson.id.replace('-', '.')}</span>
                  <strong>{lesson.title}</strong>
                  <span className="lesson-row-official">{lesson.official.replace(/;$/, '')}</span>
                  <span className="lesson-row-meta">
                    <span>
                      <Clock size={13} aria-hidden="true" /> {lesson.minutes} min
                    </span>
                    <span>
                      <Layers size={13} aria-hidden="true" /> {cards} {cards === 1 ? 'fiszka' : cards % 10 >= 2 && cards % 10 <= 4 && (cards % 100 < 12 || cards % 100 > 14) ? 'fiszki' : 'fiszek'}
                    </span>
                    {done && (
                      <span className="done-label">
                        <Check size={13} aria-hidden="true" /> przerobione
                      </span>
                    )}
                  </span>
                </span>
                <span className="lesson-row-arrow" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <nav className="section-pager" aria-label="Poprzedni i następny dział">
        {previousSection ? (
          <Link to={`/dzial/${previousSection.id}`} className="pager-card">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>
              <small>Poprzedni dział · {previousSection.id}</small>
              <strong>{previousSection.title}</strong>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextSection ? (
          <Link to={`/dzial/${nextSection.id}`} className="pager-card pager-card--next">
            <span>
              <small>Następny dział · {nextSection.id}</small>
              <strong>{nextSection.title}</strong>
            </span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ) : (
          <Link to="/fiszki" className="pager-card pager-card--next">
            <span>
              <small>Koniec działów</small>
              <strong>Utrwal wszystko fiszkami</strong>
            </span>
            <Layers size={18} aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  )
}