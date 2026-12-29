import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  Clock,
  Layers,
  Lightbulb,
  Quote,
} from 'lucide-react'
import { allLessons, getLessonCards, getNeighbors, lessonById, sectionById, sectionProgress, totalLessons } from '../data'
import { useProgress } from '../context/ProgressContext'
import { extractToc, Inline, LessonContent } from '../components/LessonContent'
import { LogoMark, ProgressBar, SectionIcon, useDocumentTitle } from '../components/ui'

function cardsLabel(count: number): string {
  if (count === 1) return '1 fiszka'
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} fiszki`
  return `${count} fiszek`
}

export function LessonPage() {
  const { lessonId } = useParams()
  const lesson = lessonId ? lessonById.get(lessonId) : undefined
  useDocumentTitle(lesson ? `${lesson.id.replace('-', '.')} ${lesson.title}` : 'Lekcja nie znaleziona')

  const { completedSet, isCompleted, toggleLesson, setLastLesson } = useProgress()
  const [showAnswer, setShowAnswer] = useState(false)
  const [checkDraft, setCheckDraft] = useState('')
  const [activeHeading, setActiveHeading] = useState('sekcja-1')
  const lastOrderRef = useRef<number | null>(null)
  const directionRef = useRef<{ id: string; direction: 'enter' | 'forward' | 'back' | 'flat' } | null>(null)
  if (lesson && directionRef.current?.id !== lesson.id) {
    const previousOrder = lastOrderRef.current
    const direction = previousOrder === null ? 'enter' : lesson.order > previousOrder ? 'forward' : lesson.order < previousOrder ? 'back' : 'flat'
    directionRef.current = { id: lesson.id, direction }
    lastOrderRef.current = lesson.order
  }
  const direction = lesson ? (directionRef.current?.direction ?? 'flat') : 'flat'

  useEffect(() => {
    setShowAnswer(false)
    setCheckDraft('')
    setActiveHeading('sekcja-1')
    if (lesson) setLastLesson(lesson.id)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [lesson, setLastLesson])

  const toc = lesson ? extractToc(lesson.content) : []

  useEffect(() => {
    if (!lesson || toc.length === 0) return
    const headings = toc
      .map((entry) => document.getElementById(entry.id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (headings.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) setActiveHeading(visible[0].target.id)
      },
      { rootMargin: '-110px 0px -68% 0px', threshold: 0 },
    )
    headings.forEach((heading) => observer.observe(heading))
    return () => observer.disconnect()
  }, [lesson, toc.length])

  if (!lesson) {
    return (
      <div className="lesson-shell lesson-shell--empty">
        <div className="empty-state">
          <span className="eyebrow">404</span>
          <h1>Nie znaleziono takiej lekcji</h1>
          <p>Lekcja mogła zostać przeniesiona albo numer jest nieprawidłowy. Wróć do mapy materiału.</p>
          <Link to="/dzialy" className="btn btn--primary">
            <ArrowLeft size={16} aria-hidden="true" /> Wszystkie działy
          </Link>
        </div>
      </div>
    )
  }

  const section = sectionById.get(lesson.sectionId)!
  const done = isCompleted(lesson.id)
  const { previous, next } = getNeighbors(lesson.id)
  const cards = getLessonCards(lesson.id)
  const progress = sectionProgress(section, completedSet)
  const style = { ['--accent' as string]: section.accent, ['--soft' as string]: section.soft }
  const readingPercent = Math.round((lesson.order / totalLessons) * 100)

  const checkFieldId = `check-${lesson.id}`

  return (
    <div className="lesson-shell" style={style}>
      <a className="skip-link" href="#main-content">
        Przejdź do treści
      </a>
      <header className="lesson-topbar">
        <div className="lesson-topbar-left">
          <Link to="/" className="lesson-brand" aria-label="Agora — pulpit">
            <LogoMark size={34} />
            <span>Agora</span>
          </Link>
          <span className="topbar-divider" aria-hidden="true" />
          <Link to={`/dzial/${section.id}`} className="topbar-section">
            <span className="topbar-roman">{section.id}</span>
            <span>{section.shortTitle}</span>
          </Link>
        </div>
        <div className="lesson-topbar-actions">
          <Link to={`/fiszki?lekcja=${lesson.id}`} className="btn btn--ghost btn--sm topbar-flashcards">
            <Layers size={16} aria-hidden="true" /> <span>Fiszki z lekcji</span>
          </Link>
          <button
            type="button"
            className={`btn btn--sm ${done ? 'btn--done' : 'btn--primary'}`}
            onClick={() => toggleLesson(lesson.id)}
            aria-pressed={done}
          >
            <Check size={16} aria-hidden="true" />
            <span>{done ? 'Przerobione' : 'Oznacz jako przerobione'}</span>
          </button>
        </div>
      </header>
      <div className="lesson-progress-line" aria-hidden="true">
        <span style={{ width: `${readingPercent}%`, background: section.accent }} />
      </div>

      <div key={lesson.id} className={`lesson-layout lesson-layout--${direction}`}>
        <aside className="lesson-rail lesson-rail--left" aria-label="Lekcje w dziale">
          <Link to={`/dzial/${section.id}`} className="rail-back">
            <ArrowLeft size={15} aria-hidden="true" /> Dział {section.id}
          </Link>
          <div className="rail-section-head">
            <span className="rail-section-icon" style={{ backgroundColor: section.soft, color: section.accent }}>
              <SectionIcon icon={section.icon} size={19} />
            </span>
            <div>
              <small>Dział {section.id}</small>
              <strong>{section.title}</strong>
            </div>
          </div>
          <div className="rail-progress">
            <div>
              <span>Postęp działu</span>
              <strong>
                {progress.done}/{progress.total}
              </strong>
            </div>
            <ProgressBar value={progress.percent} color={section.accent} height={5} />
          </div>
          <ol className="rail-lessons">
            {section.lessons.map((item) => {
              const itemDone = completedSet.has(item.id)
              const current = item.id === lesson.id
              return (
                <li key={item.id}>
                  <Link
                    to={`/lekcja/${item.id}`}
                    className={`rail-lesson ${current ? 'is-current' : ''} ${itemDone ? 'is-done' : ''}`}
                    aria-current={current ? 'page' : undefined}
                  >
                    <span className="rail-lesson-mark" aria-hidden="true">
                      {itemDone ? <Check size={13} /> : String(item.sectionOrder).padStart(2, '0')}
                    </span>
                    <span className="rail-lesson-copy">
                      <small>
                        {item.id.replace('-', '.')}
                        {current && <span className="rail-lesson-now">Teraz</span>}
                      </small>
                      <span>{item.title}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </aside>

        <nav className="lesson-crumbs" aria-label="Ścieżka nawigacji">
          <Link to="/dzialy">Działy</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/dzial/${section.id}`}>Dział {section.id} · {section.shortTitle}</Link>
        </nav>

        <main className="lesson-main" id="main-content" tabIndex={-1}>
          <details className="mobile-lesson-index">
            <summary>
              <span>
                <BookOpen size={16} aria-hidden="true" /> Spis lekcji działu {section.id}
              </span>
              <span>
                {progress.done}/{progress.total} <ChevronRight size={16} aria-hidden="true" />
              </span>
            </summary>
            <ol>
              {section.lessons.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/lekcja/${item.id}`}
                    className={item.id === lesson.id ? 'is-current' : ''}
                    aria-current={item.id === lesson.id ? 'page' : undefined}
                  >
                    <span aria-hidden="true">{completedSet.has(item.id) ? <Check size={13} /> : String(item.sectionOrder).padStart(2, '0')}</span>
                    {item.id.replace('-', '.')} {item.title}
                  </Link>
                </li>
              ))}
            </ol>
          </details>

          <article className="lesson-article">
            <div className="lesson-meta-row">
              <span className="lesson-code">
                Lekcja {lesson.order} z {totalLessons} · Wymaganie {lesson.id.replace('-', '.')}
              </span>
              <span className="lesson-time">
                <Clock size={14} aria-hidden="true" /> ok. {lesson.minutes} min
              </span>
            </div>
            <h1 className="lesson-title">{lesson.title}</h1>
            <p className="lesson-lead">{lesson.lead}</p>

            <blockquote className="official-box">
              <div className="official-top">
                <span className="official-label">
                  <Quote size={14} aria-hidden="true" /> Podstawa programowa
                </span>
                <span className="official-source">Dz.U. 2024 poz. 1019 · dział {section.id} pkt {lesson.number}</span>
              </div>
              <p>{lesson.official}</p>
            </blockquote>

            <LessonContent content={lesson.content} />

            <section className="check-card" aria-label="Pytanie kontrolne">
              <div className="check-head">
                <span className="check-icon">
                  <Lightbulb size={18} aria-hidden="true" />
                </span>
                <span className="eyebrow">Sprawdź się</span>
              </div>
              <h2>{lesson.check.question}</h2>
              {showAnswer ? (
                <div className="check-answer">
                  {checkDraft.trim() && (
                    <div className="check-draft">
                      <span className="check-answer-label">Twoja odpowiedź</span>
                      <p>{checkDraft.trim()}</p>
                    </div>
                  )}
                  <span className="check-answer-label">Przykładowa odpowiedź</span>
                  <p>
                    <Inline text={lesson.check.answer} />
                  </p>
                  <button type="button" className="text-button" onClick={() => setShowAnswer(false)}>
                    Ukryj odpowiedź
                  </button>
                </div>
              ) : (
                <div className="check-attempt">
                  <label className="check-attempt-label" htmlFor={checkFieldId}>
                    Najpierw spróbuj odpowiedzieć z pamięci — własnymi słowami. Dopiero potem sprawdź przykładową odpowiedź.
                  </label>
                  <textarea
                    id={checkFieldId}
                    className="check-attempt-input"
                    rows={3}
                    value={checkDraft}
                    onChange={(event) => setCheckDraft(event.target.value)}
                    placeholder="Twoja odpowiedź (opcjonalnie)"
                  />
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => setShowAnswer(true)}>
                    Pokaż przykładową odpowiedź
                  </button>
                </div>
              )}
            </section>

            {cards.length > 0 && (
              <section className="lesson-terms" aria-label="Pojęcia z lekcji">
                <div className="lesson-terms-head">
                  <div>
                    <span className="eyebrow">Słowniczek</span>
                    <h2>Pojęcia z tej lekcji</h2>
                  </div>
                  <Link to={`/fiszki?lekcja=${lesson.id}`} className="btn btn--soft btn--sm">
                    <Layers size={15} aria-hidden="true" /> Ucz się fiszek
                  </Link>
                </div>
                <div className="term-grid">
                  {cards.map((card, index) => (
                    <div key={card.id} className="term-card" style={{ ['--i' as string]: Math.min(index, 6) }}>
                      <strong>{card.term}</strong>
                      <p>{card.definition}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="lesson-finish">
              <div className="lesson-finish-copy">
                <span className="eyebrow">Koniec lekcji</span>
                <h3>{done ? 'Masz tę lekcję przerobioną' : 'Masz już całość? Odhacz ją'}</h3>
                <p>{done ? 'Możesz iść dalej albo wrócić do fiszek i utrwalić pojęcia.' : 'Odhaczenie zapisuje postęp w tym dziale i odblokowuje poczucie rytmu.'}</p>
              </div>
              <button
                type="button"
                className={`btn ${done ? 'btn--done' : 'btn--primary'}`}
                onClick={() => toggleLesson(lesson.id)}
                aria-pressed={done}
              >
                <Check size={17} aria-hidden="true" /> {done ? 'Przerobione' : 'Oznacz jako przerobione'}
              </button>
            </div>
          </article>

          <nav className="lesson-pager" aria-label="Poprzednia i następna lekcja">
            {previous ? (
              <Link to={`/lekcja/${previous.id}`} className="lesson-pager-card">
                <ArrowLeft size={18} aria-hidden="true" />
                <span>
                  <small>Poprzednia · {previous.id.replace('-', '.')}</small>
                  <strong>{previous.title}</strong>
                </span>
              </Link>
            ) : (
              <Link to={`/dzial/${section.id}`} className="lesson-pager-card">
                <ArrowLeft size={18} aria-hidden="true" />
                <span>
                  <small>Początek materiału</small>
                  <strong>Wróć do działu {section.id}</strong>
                </span>
              </Link>
            )}
            {next ? (
              <Link to={`/lekcja/${next.id}`} className="lesson-pager-card lesson-pager-card--next">
                <span>
                  <small>Następna · {next.id.replace('-', '.')}</small>
                  <strong>{next.title}</strong>
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ) : (
              <Link to="/fiszki" className="lesson-pager-card lesson-pager-card--next">
                <span>
                  <small>Koniec materiału</small>
                  <strong>Utrwal wszystko fiszkami</strong>
                </span>
                <Layers size={18} aria-hidden="true" />
              </Link>
            )}
          </nav>
        </main>

        <aside className="lesson-rail lesson-rail--right" aria-label="Spis treści lekcji">
          {toc.length > 0 && (
            <div className="toc-card">
              <span className="eyebrow">W tej lekcji</span>
              <nav>
                {toc.map((entry) => (
                  <a key={entry.id} href={`#${entry.id}`} className={activeHeading === entry.id ? 'is-active' : ''}>
                    {entry.label}
                  </a>
                ))}
              </nav>
            </div>
          )}
          <div className="rail-note">
            <span className="rail-note-icon">
              <Layers size={18} aria-hidden="true" />
            </span>
            <strong>{cardsLabel(cards.length)}</strong>
            <p>Pojęcia z tej lekcji czekają w talii fiszek. Powtórz je, zanim przejdziesz dalej.</p>
            <Link to={`/fiszki?lekcja=${lesson.id}`}>
              Otwórz fiszki <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="rail-source">
            <span>Źródło wymagania</span>
            <p>Załącznik nr 1 do rozporządzenia Ministra Edukacji z 28 czerwca 2024 r. (Dz.U. 2024 poz. 1019).</p>
          </div>
        </aside>
      </div>
    </div>
  )
}