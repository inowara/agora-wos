import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Flame,
  Layers,
  Play,
  Sparkles,
  Target,
} from 'lucide-react'
import { allLessons, flashcards, getNeighbors, lessonById, sectionProgress, sections, totalLessons } from '../data'
import { useProgress } from '../context/ProgressContext'
import { nextIncompleteLesson } from '../lib/progress'
import { ProgressBar, ProgressRing, SectionIcon, useDocumentTitle } from '../components/ui'

const EXAM_DATE = new Date('2027-05-12T09:00:00+02:00')

function daysUntilExam(): number {
  const now = new Date()
  return Math.ceil((EXAM_DATE.getTime() - now.getTime()) / 86_400_000)
}

function todayLabel(): string {
  const formatted = new Intl.DateTimeFormat('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())
  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

export function DashboardPage() {
  useDocumentTitle('Pulpit')
  const { completedSet, state, dueCardIds, streak, today } = useProgress()

  const done = allLessons.filter((lesson) => completedSet.has(lesson.id)).length
  const percent = totalLessons ? Math.round((done / totalLessons) * 100) : 0
  const knownCards = flashcards.filter((card) => state.cardStatus[card.id] === 'known').length
  const dueCards = flashcards.filter((card) => dueCardIds.has(card.id)).length
  const firstIncompleteId = nextIncompleteLesson(allLessons.map((lesson) => lesson.id), state.completedLessons)
  const lastVisited = state.lastLessonId ? lessonById.get(state.lastLessonId) : undefined
  const targetLesson = lastVisited ?? (firstIncompleteId ? lessonById.get(firstIncompleteId) : undefined) ?? allLessons[0]
  const upNext = firstIncompleteId ? lessonById.get(firstIncompleteId) : allLessons[allLessons.length - 1]
  const targetSection = sections.find((section) => section.id === targetLesson.sectionId) ?? sections[0]
  const ctaLabel = lastVisited ? (completedSet.has(lastVisited.id) ? 'Wróć do lekcji' : 'Kontynuuj naukę') : 'Zacznij naukę'
  const days = daysUntilExam()
  const completedSections = sections.filter((section) => sectionProgress(section, completedSet).percent === 100).length
  const nextNeighbor = getNeighbors(targetLesson.id).next

  return (
    <div className="page dashboard">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Twoja matura z WOS-u</span>
          <h1>
            Wiedza obywatelska. <em>Po kolei.</em>
          </h1>
          <p className="page-lead">
            Cały zakres rozszerzony w 15 działach i 128 lekcjach — dokładnie w kolejności z Dziennika Ustaw. Czytasz, utrwalasz fiszki, sprawdzasz się.
          </p>
        </div>
        <div className="date-stamp">
          <span>{todayLabel()}</span>
          <small>{days > 0 ? `${days} dni do matury 2027` : 'Matura 2027 · 12 maja'}</small>
        </div>
      </header>

      <div className="dash-top">
        <section className="hero-card">
          <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
          <div className="hero-copy">
            <span className="hero-kicker">
              <Sparkles size={14} aria-hidden="true" /> Zgodnie z podstawą programową z 2024 r.
            </span>
            <h2>
              Cały materiał.
              <br />
              <em>Jedna spokojna droga.</em>
            </h2>
            <p>
              Od filozoficznych koncepcji człowieka po wyzwania świata po 1989 roku. Każda lekcja odpowiada jednemu wymaganiu szczegółowemu z rozporządzenia Ministra Edukacji.
            </p>
            <div className="hero-actions">
              <Link to={`/lekcja/${targetLesson.id}`} className="btn btn--accent">
                <Play size={17} fill="currentColor" aria-hidden="true" />
                {ctaLabel}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/dzialy" className="btn btn--ghost-light">
                Przeglądaj działy
              </Link>
            </div>
            <div className="hero-next">
              <span>Teraz:</span>
              <strong>
                {targetLesson.id.replace('-', '.')} {targetLesson.title}
              </strong>
              <span className="hero-next-section">{targetSection.id}</span>
            </div>
          </div>

          <div className="hero-progress">
            <div className="hero-progress-label">
              <span>Twój postęp</span>
              <span>
                {done}/{totalLessons}
              </span>
            </div>
            <ProgressRing value={percent} size={178} stroke={11} color="#E0A45C" track="rgba(255,255,255,0.13)">
              <span className="hero-ring-value">{percent}%</span>
              <span className="hero-ring-caption">materiału</span>
            </ProgressRing>
            <div className="hero-progress-stats">
              <div>
                <strong>{completedSections}</strong>
                <span>działów ukończonych</span>
              </div>
              <div>
                <strong>{knownCards}</strong>
                <span>fiszek opanowanych</span>
              </div>
            </div>
          </div>
        </section>

        <aside className="today-card">
          <div className="today-head">
            <div>
              <span className="eyebrow">Na dziś</span>
              <h2>Twój plan</h2>
            </div>
            <span className="today-date">{todayLabel().split(',')[0]}</span>
          </div>

          <Link to={`/lekcja/${targetLesson.id}`} className="today-item today-item--lesson">
            <span className="today-icon" style={{ backgroundColor: targetSection.soft, color: targetSection.accent }}>
              <SectionIcon icon={targetSection.icon} size={19} />
            </span>
            <span className="today-item-copy">
              <small>{lastVisited ? 'Ostatnio otwarte' : 'Pierwsza lekcja'}</small>
              <strong>
                {targetLesson.id.replace('-', '.')} {targetLesson.title}
              </strong>
              <span>
                Dział {targetSection.id} · {targetLesson.minutes} min
              </span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>

          <Link
            to={dueCards > 0 ? '/fiszki?tryb=nauka&powtorka=1' : '/fiszki'}
            className="today-item"
          >
            <span className="today-icon today-icon--blue">
              <Layers size={19} aria-hidden="true" />
            </span>
            <span className="today-item-copy">
              <small>Fiszki</small>
              <strong>{dueCards > 0 ? `${dueCards} pojęć czeka na powtórkę` : knownCards > 0 ? 'Utrwal kolejne pojęcia' : 'Poznaj fiszki z pojęć'}</strong>
              <span>
                {knownCards} z {flashcards.length} opanowanych
              </span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>

          <div className="today-item today-item--static">
            <span className="today-icon today-icon--amber">
              <Flame size={19} aria-hidden="true" />
            </span>
            <span className="today-item-copy">
              <small>Rytm nauki</small>
              <strong>{streak > 0 ? `${streak} ${streak === 1 ? 'dzień' : 'dni'} z rzędu` : 'Zacznij serię dziś'}</strong>
              <span>
                Dziś: {today.lessons} lekcji, {today.cards} fiszek
              </span>
            </span>
          </div>

          <div className="today-exam">
            <div className="today-exam-icon">
              <Target size={18} aria-hidden="true" />
            </div>
            <div>
              <small>Matura 2027 · WOS</small>
              <strong>{days > 0 ? `12 maja · za ${days} dni` : '12 maja 2027, godz. 9:00'}</strong>
            </div>
            <Link to="/egzamin" aria-label="Informacje o egzaminie">
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>

      <section className="dash-section">
        <div className="section-heading-row">
          <div>
            <span className="eyebrow">Mapa materiału</span>
            <h2>15 działów, 128 wymagań</h2>
          </div>
          <div className="heading-actions">
            {upNext && !completedSet.has(upNext.id) && (
              <span className="next-hint">
                <Clock size={14} aria-hidden="true" /> Następne: {upNext.id.replace('-', '.')} {upNext.title}
              </span>
            )}
            <Link to="/dzialy" className="text-link">
              Wszystkie działy <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="section-grid">
          {sections.map((section, index) => {
            const progress = sectionProgress(section, completedSet)
            const isDone = progress.percent === 100
            const started = progress.done > 0
            return (
              <Link
                key={section.id}
                to={`/dzial/${section.id}`}
                className={`section-card ${isDone ? 'is-done' : ''}`}
                style={{ ['--accent' as string]: section.accent, ['--soft' as string]: section.soft, ['--i' as string]: Math.min(index, 9) }}
              >
                <div className="section-card-top">
                  <span className="section-card-icon">
                    <SectionIcon icon={section.icon} size={21} />
                  </span>
                  <span className="section-card-roman">{section.id}</span>
                  {isDone ? (
                    <span className="status-dot status-dot--done">
                      <Check size={13} aria-hidden="true" /> ukończony
                    </span>
                  ) : started ? (
                    <span className="status-dot">w toku</span>
                  ) : null}
                </div>
                <div className="section-card-body">
                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                </div>
                <div className="section-card-foot">
                  <div className="section-card-meta">
                    <span>
                      {progress.done}/{progress.total} lekcji
                    </span>
                    <span>{progress.percent}%</span>
                  </div>
                  <ProgressBar value={progress.percent} color={section.accent} height={5} />
                </div>
                <ArrowUpRight className="section-card-arrow" size={18} aria-hidden="true" />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="method-strip">
        <div className="method-intro">
          <span className="eyebrow">Metoda</span>
          <h2>Trzy kroki, które działają</h2>
          <p>Nie czytaj wszystkiego naraz. Jedna lekcja, jedna porcja pojęć, jedno pytanie kontrolne — i dopiero następny temat.</p>
        </div>
        <ol className="method-steps">
          <li>
            <span>01</span>
            <strong>Przeczytaj lekcję</strong>
            <p>Wymaganie z Dziennika Ustaw jest na początku, więc od razu wiesz, czego szukać.</p>
          </li>
          <li>
            <span>02</span>
            <strong>Utrwal fiszki</strong>
            <p>Pojęcia z danej lekcji są pod tekstem. Wracaj do nich, aż odpowiedź przychodzi sama.</p>
          </li>
          <li>
            <span>03</span>
            <strong>Odpowiedz bez podglądania</strong>
            <p>Pytanie kontrolne sprawdza zrozumienie, a nie pamięć jednego zdania.</p>
          </li>
        </ol>
      </section>
    </div>
  )
}