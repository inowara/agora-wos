import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Circle,
  CircleCheck,
  ClipboardList,
  ExternalLink,
  Info,
  Lightbulb,
  Search,
} from 'lucide-react'
import { sections } from '../data'
import { ProgressRing, SectionIcon, useDocumentTitle } from '../components/ui'
import {
  ZADANIA_META,
  ZADANIA_SECTIONS,
  ZADANIA_TYPE_LABELS,
  loadZadaniaProgress,
  loadZadaniaSection,
  saveZadaniaProgress,
  zadanieHtmlToText,
  type ZadanieSectionData,
  type ZadanieSectionMeta,
  type ZadanieTask,
  type ZadanieType,
  type ZadaniaProgress,
} from '../data/zadania'

const PAGE_SIZE = 30

type FilterType = 'wszystkie' | ZadanieType
const FILTER_ORDER: FilterType[] = ['wszystkie', 'otwarte', 'zamkniete', 'mieszane']

function plural(count: number, one: string, few: string, many: string): string {
  if (count === 1) return one
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

const tasksWord = (count: number) => plural(count, 'zadanie', 'zadania', 'zadań')

/** Wyszukiwanie bez rozróżniania polskich znaków diakrytycznych („konstytucja” znajdzie „Konstytucja”). */
function fold(value: string): string {
  return value
    .toLocaleLowerCase('pl')
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function filterLabel(filter: FilterType): string {
  if (filter === 'wszystkie') return 'Wszystkie'
  return ZADANIA_TYPE_LABELS[filter].charAt(0).toUpperCase() + ZADANIA_TYPE_LABELS[filter].slice(1)
}

/** Etykieta arkusza bez dopisku „formuła 2015” — ten pokazujemy osobno jako plakietkę. */
function shortExam(task: ZadanieTask): string {
  return task.exam.replace(/,\s*formuła 2015\s*$/i, '').trim()
}

function sectionColors(roman: string): { accent: string; soft: string; description: string; icon: string } {
  const lessonSection = sections.find((item) => item.id === roman)
  return {
    accent: lessonSection?.accent ?? '#245447',
    soft: lessonSection?.soft ?? '#e6eee9',
    description: lessonSection?.description ?? '',
    icon: lessonSection?.icon ?? 'layers',
  }
}

function LoadingBlock({ label }: { label: string }) {
  return (
    <div className="zadania-state" role="status">
      <span className="atlas-spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  )
}

function ErrorBlock({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="zadania-state" role="alert">
      <p>Nie udało się wczytać zadań. Sprawdź połączenie z internetem i spróbuj ponownie.</p>
      <button type="button" className="btn btn--outline" onClick={onRetry}>
        Spróbuj ponownie
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Widok 1: lista działów (kolorowe karty — inny układ niż „Działy”)  */
/* ------------------------------------------------------------------ */

function ZadaniaOverview({ progress }: { progress: ZadaniaProgress }) {
  const doneBySection = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const id of progress.done) {
      const slug = progress.sections[id]
      if (slug) counts[slug] = (counts[slug] ?? 0) + 1
    }
    return counts
  }, [progress.done, progress.sections])
  const doneTotal = progress.done.length
  const years = ZADANIA_META.sections.flatMap((section) => section.years)
  const minYear = years.length ? Math.min(...years) : 2014
  const maxYear = years.length ? Math.max(...years) : 2026

  return (
    <>
      <header className="exam-hero zadania-hero">
        <div className="exam-hero-copy">
          <span className="eyebrow eyebrow--light">Zadania maturalne · arkusze CKE</span>
          <h1>
            Zadania maturalne <em>dział po dziale.</em>
          </h1>
          <p>
            {ZADANIA_META.total.toLocaleString('pl-PL')} {tasksWord(ZADANIA_META.total)} z arkuszy maturalnych CKE z wiedzy o społeczeństwie, ułożone w {ZADANIA_SECTIONS.length} działów — tak jak na stronie conamature.pl. Czytaj materiał źródłowy, pisz odpowiedź własnymi słowami, a potem porównaj ją z rozwiązaniem krok po kroku.
          </p>
          <div className="exam-hero-tags">
            <span>
              <ClipboardList size={14} aria-hidden="true" /> {ZADANIA_META.total.toLocaleString('pl-PL')} {tasksWord(ZADANIA_META.total)}
            </span>
            <span>
              <BookOpen size={14} aria-hidden="true" /> {ZADANIA_SECTIONS.length} działów
            </span>
            <span>
              <CalendarDays size={14} aria-hidden="true" /> arkusze {minYear}–{maxYear}
            </span>
          </div>
        </div>
        <div className="exam-hero-mark zadania-hero-mark" aria-hidden="true">
          <span>{ZADANIA_META.total}</span>
          <small>zadania CKE</small>
        </div>
      </header>

      <div className="exam-facts zadania-facts">
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <ClipboardList size={20} aria-hidden="true" />
          </span>
          <strong>{ZADANIA_META.total.toLocaleString('pl-PL')}</strong>
          <span>zadań z arkuszy CKE na poziomie rozszerzonym (osobno dla Formuły 2023 i 2015)</span>
        </div>
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <BookOpen size={20} aria-hidden="true" />
          </span>
          <strong>{ZADANIA_SECTIONS.length} działów</strong>
          <span>od Dobra wspólnego po Świat po 1989 roku — zgodnie z wymaganiami egzaminacyjnymi</span>
        </div>
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <CalendarDays size={20} aria-hidden="true" />
          </span>
          <strong>
            {minYear}–{maxYear}
          </strong>
          <span>lata arkuszy: od najnowszych (maj, czerwiec, próbne) po starsze arkusze</span>
        </div>
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <CircleCheck size={20} aria-hidden="true" />
          </span>
          <strong>{doneTotal}</strong>
          <span>zadań oznaczonych jako zrobione — Twój postęp zapisuje się w tej przeglądarce</span>
        </div>
      </div>

      <section className="zadania-block" aria-labelledby="zadania-dzialy-title">
        <div className="zadania-block-head">
          <div>
            <span className="eyebrow">Wybierz dział</span>
            <h2 id="zadania-dzialy-title">Zadania według działów</h2>
          </div>
          <p>Każda karta to jeden dział z pulą zadań z arkuszy CKE. W środku znajdziesz wyszukiwarkę, filtry typów zadań, pełne treści z materiałami źródłowymi i rozwiązania krok po kroku.</p>
        </div>

        <div className="zadania-decks">
          {ZADANIA_SECTIONS.map((section, index) => {
            const colors = sectionColors(section.roman)
            const done = Math.min(doneBySection[section.slug] ?? 0, section.count)
            const percent = section.count ? Math.round((done / section.count) * 100) : 0
            const isDone = section.count > 0 && done >= section.count
            const started = done > 0
            const yearsLabel = section.years.length === 2 ? `${section.years[0]}–${section.years[1]}` : ''
            const statusLabel = isDone
              ? `ukończony · ${done} z ${section.count} zadań`
              : started
                ? `w toku · ${done} z ${section.count} zadań`
                : `0 z ${section.count} zadań`
            return (
              <Link
                key={section.slug}
                to={`/zadania?dzial=${section.slug}`}
                className={`zadania-deck ${isDone ? 'is-done' : ''}`}
                style={{ ['--accent' as string]: colors.accent, ['--soft' as string]: colors.soft, ['--i' as string]: Math.min(index, 9) }}
              >
                <div className="zadania-deck-top">
                  <span className="zadania-deck-num" aria-hidden="true">
                    <span>{section.roman}</span>
                    <SectionIcon icon={colors.icon} size={18} />
                  </span>
                  <div className="zadania-deck-heading">
                    <h3 className="zadania-deck-title">{section.title}</h3>
                    <span className="zadania-deck-desc">{colors.description || section.lead}</span>
                  </div>
                  <span className="zadania-deck-count">
                    <strong>{section.count}</strong>
                    <small>{tasksWord(section.count)}</small>
                  </span>
                </div>
                <div className="zadania-deck-body">
                  <div className="zadania-deck-chips">
                    <span>otwarte {section.typeCounts.otwarte}</span>
                    {section.typeCounts.zamkniete > 0 && <span>zamknięte {section.typeCounts.zamkniete}</span>}
                    {section.typeCounts.mieszane > 0 && <span>wybór z uzasadnieniem {section.typeCounts.mieszane}</span>}
                    {yearsLabel && <span>lata {yearsLabel}</span>}
                  </div>
                  <div className="zadania-deck-foot">
                    <span className="zadania-deck-bar" aria-hidden="true">
                      <span className="zadania-deck-progress" style={{ width: `${percent}%`, background: colors.accent }} />
                    </span>
                    <span className="zadania-deck-status">{statusLabel}</span>
                    <span className="zadania-deck-go" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <p className="zadania-attribution">
        <Info size={15} aria-hidden="true" />
        <span>
          {ZADANIA_META.attribution} Pod każdym zadaniem znajdziesz rozwiązanie krok po kroku: przykładową odpowiedź, zasady punktacji i najczęstszy błąd.
        </span>
      </p>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Widok 2: lista zadań działu (większy, nowoczesny widok)            */
/* ------------------------------------------------------------------ */

function ZadanieCard({ task, slug, done }: { task: ZadanieTask; slug: string; done: boolean }) {
  return (
    <li>
      <Link
        to={`/zadania?dzial=${slug}&zadanie=${encodeURIComponent(task.id)}`}
        className={`zadania-tcard ${done ? 'is-done' : ''}`}
      >
        <span className="zadania-tcard-top">
          <span className="zadania-tcard-num" aria-hidden="true">
            {task.number}
          </span>
          <span className={`zadania-pill zadania-pill--${task.type}`}>{ZADANIA_TYPE_LABELS[task.type]}</span>
          <span className="zadania-tcard-pts">{task.points} pkt</span>
        </span>
        <span className="zadania-tcard-exam">
          {shortExam(task)}
          {task.formula2015 ? ' · formuła 2015' : ''}
        </span>
        <span className="zadania-tcard-excerpt">{task.excerpt || task.kind}</span>
        <span className="zadania-tcard-foot">
          <span className="zadania-tcard-cta">
            Rozwiąż zadanie <ArrowRight size={14} aria-hidden="true" />
          </span>
          {done && (
            <span className="zadania-tcard-done">
              <CircleCheck size={15} aria-hidden="true" /> zrobione
            </span>
          )}
        </span>
      </Link>
    </li>
  )
}

function ZadaniaSectionView({
  meta,
  data,
  doneSet,
  onBack,
}: {
  meta: ZadanieSectionMeta
  data: ZadanieSectionData
  doneSet: Set<string>
  onBack: () => void
}) {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<FilterType>('wszystkie')
  const [visible, setVisible] = useState(PAGE_SIZE)

  const searchIndex = useMemo(() => {
    const map = new Map<string, string>()
    for (const task of data.tasks) {
      map.set(task.id, fold(`${task.number} ${task.exam} ${task.examFull} ${task.kind} ${zadanieHtmlToText(task.html)}`))
    }
    return map
  }, [data])

  const filtered = useMemo(() => {
    const needle = fold(query.trim())
    return data.tasks.filter((task) => {
      if (typeFilter !== 'wszystkie' && task.type !== typeFilter) return false
      if (!needle) return true
      return (searchIndex.get(task.id) ?? '').includes(needle)
    })
  }, [data, query, searchIndex, typeFilter])

  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [query, typeFilter])

  const colors = sectionColors(meta.roman)
  const yearsLabel = meta.years.length === 2 ? `${meta.years[0]}–${meta.years[1]}` : ''
  const doneInSection = data.tasks.filter((task) => doneSet.has(task.id)).length
  const donePercent = data.tasks.length ? Math.round((doneInSection / data.tasks.length) * 100) : 0
  const shown = filtered.slice(0, visible)

  return (
    <div className="zadania-section" style={{ ['--accent' as string]: colors.accent, ['--soft' as string]: colors.soft }}>
      <div className="zadania-topline">
        <button type="button" className="study-back" onClick={onBack}>
          <ArrowLeft size={15} aria-hidden="true" /> Wszystkie działy
        </button>
        <Link to={`/dzial/${meta.roman}`} className="text-link">
          Lekcje działu {meta.roman} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <header className="zadania-section-hero">
        <div className="zadania-section-hero-copy">
          <span className="eyebrow eyebrow--light">Dział {meta.roman} · zadania maturalne CKE</span>
          <h1>{meta.title}</h1>
          <p>{colors.description || meta.lead}</p>
          <div className="zadania-section-tags">
            <span>
              <ClipboardList size={14} aria-hidden="true" /> {data.tasks.length} {tasksWord(data.tasks.length)}
            </span>
            <span>otwarte {meta.typeCounts.otwarte}</span>
            {meta.typeCounts.zamkniete > 0 && <span>zamknięte {meta.typeCounts.zamkniete}</span>}
            {meta.typeCounts.mieszane > 0 && <span>wybór z uzasadnieniem {meta.typeCounts.mieszane}</span>}
            {yearsLabel && (
              <span>
                <CalendarDays size={14} aria-hidden="true" /> arkusze {yearsLabel}
              </span>
            )}
          </div>
        </div>
        <div className="zadania-section-side">
          <ProgressRing value={donePercent} size={122} stroke={9} color="#E0A45C" track="rgba(255,255,255,0.14)">
            <span className="zadania-ring-value">{donePercent}%</span>
          </ProgressRing>
          <span className="zadania-ring-caption">
            {doneInSection} z {data.tasks.length} zadań zrobionych
          </span>
        </div>
      </header>

      <div className="zadania-toolbar">
        <label className="zadania-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Szukaj w zadaniach</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Szukaj: np. Konstytucja, 5.2, maj 2026…"
            autoComplete="off"
          />
        </label>
        <div className="zadania-filters" role="group" aria-label="Filtruj zadania po typie">
          {FILTER_ORDER.map((filter) => {
            const count = filter === 'wszystkie' ? data.tasks.length : data.tasks.filter((task) => task.type === filter).length
            if (filter !== 'wszystkie' && count === 0) return null
            return (
              <button
                key={filter}
                type="button"
                className={`zadania-filter ${typeFilter === filter ? 'is-active' : ''}`}
                aria-pressed={typeFilter === filter}
                onClick={() => setTypeFilter(filter)}
              >
                {filterLabel(filter)} <span>{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      <p className="zadania-count" role="status">
        {filtered.length === data.tasks.length
          ? `Wszystkie zadania: ${data.tasks.length}`
          : `Znaleziono ${filtered.length} ${tasksWord(filtered.length)} z ${data.tasks.length}`}
      </p>

      {shown.length > 0 ? (
        <>
          <ol className="zadania-tasks">
            {shown.map((task) => (
              <ZadanieCard key={task.id} task={task} slug={meta.slug} done={doneSet.has(task.id)} />
            ))}
          </ol>
          {filtered.length > visible && (
            <div className="zadania-more-wrap">
              <button type="button" className="btn btn--outline zadania-more" onClick={() => setVisible((value) => value + PAGE_SIZE)}>
                Pokaż więcej <span>pozostało {filtered.length - visible} z {filtered.length}</span>
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="zadania-empty">
          <p>Brak zadań pasujących do filtrów.</p>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => {
              setQuery('')
              setTypeFilter('wszystkie')
            }}
          >
            Wyczyść filtry
          </button>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Widok 3: pojedyncze zadanie                                        */
/* ------------------------------------------------------------------ */

function ZadanieTaskView({
  meta,
  data,
  task,
  progress,
  onBack,
  onToggleDone,
}: {
  meta: ZadanieSectionMeta
  data: ZadanieSectionData
  task: ZadanieTask
  progress: ZadaniaProgress
  onBack: () => void
  onToggleDone: (id: string, slug: string) => void
}) {
  const [answer, setAnswer] = useState('')
  const colors = sectionColors(meta.roman)
  const index = data.tasks.findIndex((item) => item.id === task.id)
  const previous = index > 0 ? data.tasks[index - 1] : null
  const next = index >= 0 && index < data.tasks.length - 1 ? data.tasks[index + 1] : null
  const done = progress.done.includes(task.id)
  const imgBase = `${import.meta.env.BASE_URL}zadania-img/`
  const resolveHtml = (value: string) => value.split('__IMG_BASE__').join(imgBase)
  const html = useMemo(() => task.html.split('__IMG_BASE__').join(imgBase), [task.html, imgBase])
  const solution = task.solution
  const taskHref = (id: string) => `/zadania?dzial=${meta.slug}&zadanie=${encodeURIComponent(id)}`

  return (
    <div className="zadania-task" style={{ ['--accent' as string]: colors.accent, ['--soft' as string]: colors.soft }}>
      <div className="zadania-topline">
        <button type="button" className="study-back" onClick={onBack}>
          <ArrowLeft size={15} aria-hidden="true" /> {meta.title}
        </button>
        <span className="zadania-task-pos">
          Zadanie {index + 1} z {data.tasks.length} · Dział {meta.roman}
        </span>
      </div>

      <article className="zadania-task-card">
        <header className="zadania-task-head">
          <div>
            <span className="eyebrow">
              Dział {meta.roman} · {meta.title}
            </span>
            <h1>Zadanie {task.number}</h1>
            <div className="zadania-task-chips">
              <span className={`zadania-pill zadania-pill--${task.type}`}>{ZADANIA_TYPE_LABELS[task.type]}</span>
              <span className="zadania-pill zadania-pill--ghost">{shortExam(task)}</span>
              <span className="zadania-pill zadania-pill--ghost">{task.points} pkt</span>
              {task.formula2015 && <span className="zadania-pill zadania-pill--ghost">formuła 2015</span>}
            </div>
          </div>
          <span className={`zadania-task-state ${done ? 'is-done' : ''}`}>
            {done ? (
              <>
                <CircleCheck size={15} aria-hidden="true" /> Zrobione
              </>
            ) : (
              'Do zrobienia'
            )}
          </span>
        </header>

        <div className="tz-paper" dangerouslySetInnerHTML={{ __html: html }} />
      </article>

      <section className="zadania-answer" aria-labelledby="zadania-answer-title">
        <h2 id="zadania-answer-title">Twoja odpowiedź</h2>
        <textarea
          className="zadania-answer-input"
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="Wpisz odpowiedź własnymi słowami…"
          maxLength={6000}
          aria-label="Twoja odpowiedź"
        />
        <div className="zadania-answer-foot">
          <span>{answer.length} / 6000 znaków · odpowiedź nie jest zapisywana</span>
          {answer.length > 0 && (
            <button type="button" className="text-button" onClick={() => setAnswer('')}>
              Wyczyść odpowiedź
            </button>
          )}
        </div>
        <div className="zadania-answer-actions">
          <button
            type="button"
            className={done ? 'btn btn--soft' : 'btn btn--outline'}
            aria-pressed={done}
            onClick={() => onToggleDone(task.id, meta.slug)}
          >
            {done ? <CircleCheck size={16} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
            {done ? 'Zrobione — cofnij' : 'Oznacz jako zrobione'}
          </button>
        </div>
        <p className="zadania-answer-note">
          <Info size={14} aria-hidden="true" /> Odpowiedź zniknie po opuszczeniu zadania. Znacznik „zrobione” zapisuje się w tej przeglądarce i wlicza się do postępu działu.
        </p>
      </section>

      {solution && (
        <details className="zadania-solution">
          <summary>
            <span className="zadania-solution-icon" aria-hidden="true">
              <Lightbulb size={18} />
            </span>
            <span className="zadania-solution-head">
              <strong>Rozwiązanie krok po kroku</strong>
              <small>Przykładowa odpowiedź, zasady punktacji i najczęstszy błąd</small>
            </span>
            <span className="zadania-solution-toggle" aria-hidden="true">
              <span className="more">Pokaż rozwiązanie</span>
              <span className="less">Ukryj rozwiązanie</span>
            </span>
          </summary>
          <div className="zadania-solution-body">
            {solution.steps.length > 0 && (
              <ol className="zadania-steps">
                {solution.steps.map((step, stepIndex) => (
                  <li key={stepIndex}>
                    <span className="zadania-step-num" aria-hidden="true">
                      {stepIndex + 1}
                    </span>
                    <div className="tz-paper" dangerouslySetInnerHTML={{ __html: resolveHtml(step) }} />
                  </li>
                ))}
              </ol>
            )}
            {solution.answer && (
              <div className="zadania-sol-part zadania-sol-answer">
                <h3>Odpowiedź</h3>
                <div className="tz-paper" dangerouslySetInnerHTML={{ __html: resolveHtml(solution.answer) }} />
              </div>
            )}
            {solution.scoring && (
              <div className="zadania-sol-part">
                <h3>Za co są punkty</h3>
                <div className="tz-paper" dangerouslySetInnerHTML={{ __html: resolveHtml(solution.scoring) }} />
              </div>
            )}
            {solution.mistake && (
              <div className="zadania-sol-part zadania-sol-mistake">
                <h3>Najczęstszy błąd</h3>
                <div className="tz-paper" dangerouslySetInnerHTML={{ __html: resolveHtml(solution.mistake) }} />
              </div>
            )}
            {solution.extra?.map((part) => (
              <div className="zadania-sol-part" key={part.heading}>
                <h3>{part.heading}</h3>
                <div className="tz-paper" dangerouslySetInnerHTML={{ __html: resolveHtml(part.html) }} />
              </div>
            ))}
            <p className="zadania-solution-source">Zadanie z arkusza CKE. Rozwiązanie krok po kroku pochodzi z serwisu conamature.pl.</p>
          </div>
        </details>
      )}

      <nav className="zadania-pager" aria-label="Sąsiednie zadania">
        {previous ? (
          <Link to={taskHref(previous.id)} className="zadania-pager-link">
            <small>Poprzednie zadanie</small>
            <strong>Zadanie {previous.number}</strong>
            <span>{shortExam(previous)}</span>
          </Link>
        ) : (
          <span className="zadania-pager-placeholder" aria-hidden="true" />
        )}
        {next ? (
          <Link to={taskHref(next.id)} className="zadania-pager-link zadania-pager-link--next">
            <small>Następne zadanie</small>
            <strong>Zadanie {next.number}</strong>
            <span>{shortExam(next)}</span>
          </Link>
        ) : (
          <span className="zadania-pager-placeholder" aria-hidden="true" />
        )}
      </nav>

      <p className="zadania-task-source">
        Źródło: {task.examFull || task.exam}
        {task.date ? ` · egzamin ${task.date}` : ''} · CKE. Treść zadania pobrana z conamature.pl —{' '}
        <a href={task.url} target="_blank" rel="noreferrer">
          zobacz zadanie na stronie źródłowej <ExternalLink size={12} aria-hidden="true" />
        </a>
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Strona                                                             */
/* ------------------------------------------------------------------ */

export function ZadaniaPage() {
  const [params, setParams] = useSearchParams()
  const sectionSlug = params.get('dzial') ?? ''
  const taskId = params.get('zadanie') ?? ''
  const sectionMeta = useMemo(() => ZADANIA_SECTIONS.find((section) => section.slug === sectionSlug) ?? null, [sectionSlug])

  const [progress, setProgress] = useState<ZadaniaProgress>(() => loadZadaniaProgress())
  const doneSet = useMemo(() => new Set(progress.done), [progress.done])

  const [sectionData, setSectionData] = useState<ZadanieSectionData | null>(null)
  const [sectionError, setSectionError] = useState(false)
  const [reloadTick, setReloadTick] = useState(0)

  const data = sectionData && sectionData.slug === sectionSlug ? sectionData : null
  const task = data && taskId ? (data.tasks.find((item) => item.id === taskId) ?? null) : null

  const pageTitle = task && sectionMeta ? `Zadanie ${task.number} · ${sectionMeta.title}` : sectionMeta ? `Zadania · ${sectionMeta.title}` : 'Zadania'
  useDocumentTitle(pageTitle)

  useEffect(() => {
    if (!sectionMeta) return
    let alive = true
    setSectionError(false)
    loadZadaniaSection(sectionMeta.slug)
      .then((loaded) => {
        if (alive) setSectionData(loaded)
      })
      .catch(() => {
        if (alive) {
          setSectionData(null)
          setSectionError(true)
        }
      })
    return () => {
      alive = false
    }
  }, [sectionMeta, reloadTick])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [sectionSlug, taskId])

  const updateProgress = useCallback((updater: (previous: ZadaniaProgress) => ZadaniaProgress) => {
    setProgress((previous) => {
      const next = updater(previous)
      saveZadaniaProgress(next)
      return next
    })
  }, [])

  const toggleDone = useCallback(
    (id: string, slug: string) => {
      updateProgress((previous) => {
        const isDone = previous.done.includes(id)
        const done = isDone ? previous.done.filter((item) => item !== id) : [...previous.done, id]
        const nextSections = { ...previous.sections }
        if (isDone) delete nextSections[id]
        else nextSections[id] = slug
        return { ...previous, done, sections: nextSections }
      })
    },
    [updateProgress],
  )

  const openOverview = () => setParams({})
  const openSection = (slug: string) => setParams({ dzial: slug })

  let content
  if (!sectionMeta) {
    content = sectionSlug ? (
      <div className="zadania-state" role="alert">
        <p>Nie znaleziono działu „{sectionSlug}”.</p>
        <button type="button" className="btn btn--outline" onClick={openOverview}>
          Wróć do listy działów
        </button>
      </div>
    ) : (
      <ZadaniaOverview progress={progress} />
    )
  } else if (sectionError) {
    content = <ErrorBlock onRetry={() => setReloadTick((value) => value + 1)} />
  } else if (!data) {
    content = <LoadingBlock label={taskId ? 'Ładowanie zadania…' : 'Ładowanie zadań działu…'} />
  } else if (taskId && !task) {
    content = (
      <div className="zadania-state" role="alert">
        <p>Nie znaleziono zadania w tym dziale.</p>
        <button type="button" className="btn btn--outline" onClick={() => openSection(sectionMeta.slug)}>
          Wróć do listy zadań
        </button>
      </div>
    )
  } else if (task) {
    content = (
      <ZadanieTaskView
        key={task.id}
        meta={sectionMeta}
        data={data}
        task={task}
        progress={progress}
        onBack={() => openSection(sectionMeta.slug)}
        onToggleDone={toggleDone}
      />
    )
  } else {
    content = <ZadaniaSectionView key={sectionMeta.slug} meta={sectionMeta} data={data} doneSet={doneSet} onBack={openOverview} />
  }

  return <div className="page zadania-page">{content}</div>
}
