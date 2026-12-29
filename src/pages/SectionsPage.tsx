import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Layers } from 'lucide-react'
import { allLessons, flashcards, sectionProgress, sections, totalLessons } from '../data'
import { useProgress } from '../context/ProgressContext'
import { ProgressBar, SectionIcon, useDocumentTitle } from '../components/ui'

export function SectionsPage() {
  useDocumentTitle('Działy')
  const { completedSet } = useProgress()
  const done = allLessons.filter((lesson) => completedSet.has(lesson.id)).length
  const percent = Math.round((done / totalLessons) * 100)

  return (
    <div className="page">
      <header className="page-heading page-heading--compact">
        <div>
          <span className="eyebrow">Program nauki</span>
          <h1>
            Wszystkie działy <em>po kolei.</em>
          </h1>
          <p className="page-lead">
            Kolejność działów i lekcji odpowiada dokładnie wymaganiom szczegółowym z załącznika nr 1 do rozporządzenia Ministra Edukacji z 28 czerwca 2024 r. (Dz.U. 2024 poz. 1019). Każda lekcja to jedno wymaganie.
          </p>
        </div>
        <div className="summary-card">
          <span className="eyebrow">Twój zakres</span>
          <div className="summary-numbers">
            <div>
              <strong>{done}</strong>
              <span>z {totalLessons} lekcji</span>
            </div>
            <div>
              <strong>{percent}%</strong>
              <span>ukończone</span>
            </div>
            <div>
              <strong>{flashcards.length}</strong>
              <span>fiszek w talii</span>
            </div>
          </div>
          <ProgressBar value={percent} color="#D9A05B" height={7} dark />
        </div>
      </header>

      <div className="filter-note">
        <span className="filter-note-dot" />
        <p>
          <strong>Jak czytać numery:</strong> <span className="mono">III.9</span> to dział III, wymaganie nr 9. Lekcja <span className="mono">III-9</span> omawia dokładnie to wymaganie.
        </p>
        <Link to="/fiszki" className="text-link">
          <Layers size={15} aria-hidden="true" /> Fiszki z pojęć
        </Link>
      </div>

      <div className="sections-list">
        {sections.map((section, index) => {
          const progress = sectionProgress(section, completedSet)
          const isDone = progress.percent === 100
          const started = progress.done > 0
          const firstLesson = section.lessons[0]
          const nextLesson = section.lessons.find((lesson) => !completedSet.has(lesson.id)) ?? firstLesson
          return (
            <article
              key={section.id}
              className={`section-row ${isDone ? 'is-done' : ''}`}
              style={{ ['--accent' as string]: section.accent, ['--soft' as string]: section.soft, ['--i' as string]: Math.min(index, 9) }}
            >
              <div className="section-row-num" aria-hidden="true">
                <span>{section.id}</span>
                <SectionIcon icon={section.icon} size={22} />
              </div>
              <div className="section-row-main">
                <div className="section-row-head">
                  <h2>{section.title}</h2>
                  {isDone ? (
                    <span className="status-dot status-dot--done">
                      <Check size={13} aria-hidden="true" /> ukończony
                    </span>
                  ) : started ? (
                    <span className="status-dot">w toku</span>
                  ) : (
                    <span className="status-dot status-dot--new">nowy</span>
                  )}
                </div>
                <p>{section.description}</p>
                <div className="section-row-preview">
                  {section.lessons.slice(0, 4).map((lesson) => (
                    <span key={lesson.id} className={completedSet.has(lesson.id) ? 'is-done' : ''}>
                      {lesson.id.replace('-', '.')}
                    </span>
                  ))}
                  {section.lessons.length > 4 && <span className="more">+{section.lessons.length - 4}</span>}
                </div>
              </div>
              <div className="section-row-side">
                <div className="section-row-stats">
                  <span>
                    {progress.done}/{progress.total} lekcji
                  </span>
                  <strong>{progress.percent}%</strong>
                </div>
                <ProgressBar value={progress.percent} color={section.accent} height={5} />
                <div className="section-row-actions">
                  <Link to={`/dzial/${section.id}`} className="btn btn--soft btn--sm">
                    {started && !isDone ? 'Kontynuuj dział' : isDone ? 'Powtórz dział' : 'Otwórz dział'}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  {nextLesson && (
                    <Link to={`/lekcja/${nextLesson.id}`} className="icon-link" aria-label={`Przejdź do lekcji ${nextLesson.id}`}>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}