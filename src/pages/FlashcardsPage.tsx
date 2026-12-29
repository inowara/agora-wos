import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  Layers,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Trophy,
} from 'lucide-react'
import {
  cardById,
  flashcards,
  getLessonCards,
  getSectionCards,
  lessonById,
  sectionById,
} from '../data'
import { useProgress } from '../context/ProgressContext'
import { nextKnownInterval, shuffle as shuffleCards } from '../lib/progress'
import { ProgressBar, ProgressRing, SectionIcon, useDocumentTitle } from '../components/ui'
import type { Flashcard, SectionId } from '../data/types'

type Mode = 'hub' | 'study' | 'browse'
type ExitKind = 'known' | 'review' | 'skip'

const EXIT_DURATION = 360

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function normalize(value: string): string {
  return value.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function buildSearchParams(params: { tryb?: string; dzial?: string; lekcja?: string; powtorka?: string }): URLSearchParams {
  const next = new URLSearchParams()
  if (params.tryb) next.set('tryb', params.tryb)
  if (params.dzial) next.set('dzial', params.dzial)
  if (params.lekcja) next.set('lekcja', params.lekcja)
  if (params.powtorka) next.set('powtorka', params.powtorka)
  return next
}

export function FlashcardsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { state, dueCardIds, recordCard, recordSession } = useProgress()

  const rawMode = searchParams.get('tryb')
  const dzialParam = searchParams.get('dzial')
  const lekcjaParam = searchParams.get('lekcja')
  const onlyReview = searchParams.get('powtorka') === '1'
  const mode: Mode = rawMode === 'nauka' ? 'study' : rawMode === 'przegladaj' ? 'browse' : dzialParam || lekcjaParam ? 'study' : 'hub'

  useDocumentTitle(mode === 'study' ? 'Nauka fiszek' : mode === 'browse' ? 'Przeglądaj pojęcia' : 'Fiszki')

  const lesson = lekcjaParam ? lessonById.get(lekcjaParam) : undefined
  const section = !lekcjaParam && dzialParam ? sectionById.get(dzialParam as SectionId) : undefined
  const deckInvalid = (Boolean(lekcjaParam) && !lesson) || (Boolean(dzialParam) && !lesson && !section)

  const deckCards = useMemo<Flashcard[]>(() => {
    if (lesson) return getLessonCards(lesson.id)
    if (section) return getSectionCards(section.id)
    return flashcards
  }, [lesson, section])

  const studyCards = useMemo(
    () => (onlyReview ? deckCards.filter((card) => dueCardIds.has(card.id)) : deckCards),
    [deckCards, onlyReview, dueCardIds],
  )

  const deckTitle = lesson
    ? `Fiszki: ${lesson.id.replace('-', '.')} ${lesson.title}`
    : section
      ? `Dział ${section.id} · ${section.title}`
      : 'Cała talia'
  const deckSubtitle = lesson
    ? `Dział ${lesson.sectionId} · ${getLessonCards(lesson.id).length} pojęć z tej lekcji`
    : section
      ? `${getSectionCards(section.id).length} pojęć z tego działu`
      : `Wszystkie pojęcia z 15 działów`

  const sessionKey = `${mode}|${lesson?.id ?? ''}|${section?.id ?? ''}|${onlyReview ? '1' : '0'}`

  const [queue, setQueue] = useState<Flashcard[]>([])
  const [sessionDeck, setSessionDeck] = useState<Flashcard[]>([])
  const [initializedKey, setInitializedKey] = useState('')
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [knownCount, setKnownCount] = useState(0)
  const [reviewCount, setReviewCount] = useState(0)
  const [reviewedIds, setReviewedIds] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const [exiting, setExiting] = useState<ExitKind | null>(null)
  const exitTimer = useRef<number | null>(null)

  const [query, setQuery] = useState('')
  const [browseSection, setBrowseSection] = useState<string>(dzialParam ?? 'all')
  const [browseStatus, setBrowseStatus] = useState<'all' | 'known' | 'review' | 'new'>('all')

  const startQueue = (cards: Flashcard[]) => {
    if (exitTimer.current !== null) {
      window.clearTimeout(exitTimer.current)
      exitTimer.current = null
    }
    setExiting(null)
    setQueue(cards)
    setSessionDeck(cards)
    setInitializedKey(sessionKey)
    setIndex(0)
    setFlipped(false)
    setKnownCount(0)
    setReviewCount(0)
    setReviewedIds([])
    setFinished(false)
  }

  useEffect(() => {
    if (mode !== 'study') return
    if (deckInvalid) {
      setInitializedKey(sessionKey)
      return
    }
    startQueue(studyCards)
    // Session is rebuilt only when its URL identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionKey, deckInvalid])

  useEffect(
    () => () => {
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current)
    },
    [],
  )

  const currentCard = queue[index]
  const total = queue.length
  const isLast = index === total - 1

  const advance = (result?: 'known' | 'review') => {
    if (!currentCard || exiting) return
    const complete = () => {
      if (result) {
        recordCard(currentCard.id, result)
        if (result === 'known') setKnownCount((value) => value + 1)
        else {
          setReviewCount((value) => value + 1)
          setReviewedIds((ids) => (ids.includes(currentCard.id) ? ids : [...ids, currentCard.id]))
        }
      }
      setFlipped(false)
      if (isLast) {
        setFinished(true)
        recordSession()
      } else {
        setIndex((value) => value + 1)
      }
    }
    if (prefersReducedMotion()) {
      complete()
      return
    }
    setExiting(result ?? 'skip')
    exitTimer.current = window.setTimeout(() => {
      exitTimer.current = null
      setExiting(null)
      complete()
    }, result ? EXIT_DURATION : EXIT_DURATION - 60)
  }

  useEffect(() => {
    if (mode !== 'study' || finished || !currentCard) return
    const handler = (event: KeyboardEvent) => {
      if (exiting) return
      const target = event.target as HTMLElement | null
      if (target && target.closest('button, a, input, textarea, select, summary')) return
      if (event.code === 'Space' || event.code === 'Enter') {
        event.preventDefault()
        setFlipped((value) => !value)
      } else if (flipped && event.key === '1') {
        advance('review')
      } else if (flipped && event.key === '2') {
        advance('known')
      } else if (event.key === 'ArrowRight') {
        advance()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  })

  const goHub = () => navigate('/fiszki')
  const startDeck = (params: { dzial?: string; lekcja?: string; powtorka?: string }) => {
    setSearchParams(buildSearchParams({ tryb: 'nauka', ...params }))
  }

  const knownTotal = flashcards.filter((card) => state.cardStatus[card.id] === 'known').length
  const reviewTotal = flashcards.filter((card) => state.cardStatus[card.id] === 'review').length
  const dueTotal = flashcards.filter((card) => dueCardIds.has(card.id)).length
  const unseenTotal = flashcards.length - knownTotal - reviewTotal
  const overallPercent = flashcards.length ? Math.round((knownTotal / flashcards.length) * 100) : 0

  if (mode === 'study') {
    if (deckInvalid) {
      return (
        <div className="flash-page flash-page--study">
          <StudyEmpty
            title="Nie znaleziono takiej talii"
            text="Sprawdź numer działu lub lekcji i spróbuj ponownie."
            onBack={goHub}
          />
        </div>
      )
    }

    if (initializedKey !== sessionKey) {
      return (
        <div className="flash-page flash-page--study">
          <div className="study-loading">Przygotowuję talię…</div>
        </div>
      )
    }

    if (total === 0) {
      return (
        <div className="flash-page flash-page--study">
          <StudyEmpty
            title={onlyReview ? 'Nic nie czeka na powtórkę' : 'Ta talia jest pusta'}
            text={
              onlyReview
                ? 'Wszystkie fiszki z tego zakresu są już opanowane albo nie zostały jeszcze ocenione. Możesz zacząć naukę od nowa.'
                : 'Wybierz inny dział albo wróć do całej talii.'
            }
            onBack={goHub}
            secondary={
              onlyReview
                ? {
                    label: 'Ucz się od nowa',
                    onClick: () => setSearchParams(buildSearchParams({ tryb: 'nauka', dzial: section?.id, lekcja: lesson?.id })),
                  }
                : undefined
            }
          />
        </div>
      )
    }

    if (finished) {
      const rated = knownCount + reviewCount
      return (
        <div className="flash-page flash-page--study">
          <div className="study-topbar">
            <button type="button" className="study-back" onClick={goHub}>
              <ArrowLeft size={17} aria-hidden="true" /> Wróć do talii
            </button>
            <span className="study-deck-name">{deckTitle}</span>
            <span className="study-counter">Koniec sesji</span>
          </div>
          <div className="study-summary">
            <div className="summary-badge">
              <Trophy size={30} aria-hidden="true" />
            </div>
            <span className="eyebrow">Sesja ukończona</span>
            <h1>{reviewCount === 0 ? 'Wszystko opanowane!' : 'Dobra robota. Jest co powtórzyć.'}</h1>
            <p>
              Przejrzałeś {rated} z {total} kart{onlyReview ? ' w trybie powtórki' : ''}. {knownCount > 0 ? `${knownCount} oznaczono jako opanowane.` : ''}{' '}
              {reviewCount > 0 ? `${reviewCount} wróci do Ciebie w powtórce.` : ''}
            </p>
            <p className="summary-schedule-note">
              Karty „umiem” wracają w powtórce po 3, 7, 14, 30 i 60 dniach. Karty „do powtórki” od razu czekają w kolejce powtórki.
            </p>
            <div className="summary-stats">
              <div className="summary-stat summary-stat--known">
                <strong>{knownCount}</strong>
                <span>umiem</span>
              </div>
              <div className="summary-stat summary-stat--review">
                <strong>{reviewCount}</strong>
                <span>do powtórki</span>
              </div>
              <div className="summary-stat">
                <strong>{total - rated}</strong>
                <span>pominięte</span>
              </div>
            </div>
            <div className="summary-actions">
              {reviewedIds.length > 0 && (
                <button type="button" className="btn btn--primary" onClick={() => startQueue(reviewedIds.map((id) => cardById.get(id)).filter((card): card is Flashcard => Boolean(card)))}>
                  <RotateCcw size={16} aria-hidden="true" /> Powtórz nieopanowane ({reviewedIds.length})
                </button>
              )}
              <button type="button" className="btn btn--outline" onClick={() => startQueue(sessionDeck)}>
                <RefreshCw size={16} aria-hidden="true" /> Ucz się od nowa
              </button>
              <button type="button" className="btn btn--ghost" onClick={goHub}>
                Wróć do fiszek
              </button>
            </div>
          </div>
        </div>
      )
    }

    const sessionPercent = Math.round(((index + (flipped ? 0.5 : 0)) / total) * 100)
    const cardSection = sectionById.get(currentCard.sectionId)
    const nextInterval = nextKnownInterval(state.schedule?.[currentCard.id])

    return (
      <div className="flash-page flash-page--study" style={{ ['--accent' as string]: cardSection?.accent ?? '#9D3F42', ['--soft' as string]: cardSection?.soft ?? '#F3E0E0' }}>
        <div className="study-topbar">
          <button type="button" className="study-back" onClick={goHub}>
            <ArrowLeft size={17} aria-hidden="true" /> Wróć do talii
          </button>
          <div className="study-deck">
            <span className="study-deck-name">{deckTitle}</span>
            <span className="study-deck-sub">{deckSubtitle}</span>
          </div>
          <span className="study-counter" key={index}>
            Karta {index + 1} z {total}
          </span>
        </div>
        <div className="study-progress">
          <ProgressBar value={sessionPercent} color="#D9A05B" height={5} dark />
        </div>

        <div className={`study-stage ${exiting ? 'is-exiting' : ''}`}>
          <button
            key={currentCard.id}
            type="button"
            disabled={exiting !== null}
            className={`flashcard ${flipped ? 'is-flipped' : ''} ${exiting ? `is-exiting is-exiting--${exiting}` : ''}`}
            onClick={() => setFlipped((value) => !value)}
            aria-label={flipped ? `Odpowiedź: ${currentCard.term}. Kliknij, aby wrócić do przodu karty.` : `Pojęcie: ${currentCard.term}. Kliknij, aby zobaczyć definicję.`}
          >
            <span className="flashcard-inner">
              <span className="flashcard-face flashcard-front">
                <span className="flashcard-top">
                  <span className="flashcard-tag">
                    <SectionIcon icon={cardSection?.icon ?? 'user'} size={14} /> Dział {currentCard.sectionId} · {currentCard.lessonId.replace('-', '.')}
                  </span>
                  <span className="flashcard-side-label">Pojęcie</span>
                </span>
                <span className="flashcard-term">{currentCard.term}</span>
                <span className="flashcard-hint">
                  <span className="hint-key">Spacja</span>
                  <span className="hint-desktop"> lub kliknij, aby odwrócić</span>
                  <span className="hint-touch">Kliknij, aby odwrócić</span>
                </span>
              </span>
              <span className="flashcard-face flashcard-back">
                <span className="flashcard-top">
                  <span className="flashcard-tag">
                    <SectionIcon icon={cardSection?.icon ?? 'user'} size={14} /> Dział {currentCard.sectionId} · {currentCard.lessonId.replace('-', '.')}
                  </span>
                  <span className="flashcard-side-label">Definicja</span>
                </span>
                <span className="flashcard-back-term">{currentCard.term}</span>
                <span className="flashcard-definition">{currentCard.definition}</span>
                <span className="flashcard-hint">
                  Oceń, czy umiesz to pojęcie
                </span>
              </span>
            </span>
          </button>

          {exiting && exiting !== 'skip' && (
            <span className={`flash-feedback flash-feedback--${exiting}`} aria-hidden="true">
              {exiting === 'known' ? <Check size={17} aria-hidden="true" /> : <RotateCcw size={16} aria-hidden="true" />}
              {exiting === 'known' ? 'Umiem' : 'Do powtórki'}
            </span>
          )}

          <div className="flash-controls">
            {!flipped ? (
              <button type="button" className="btn btn--primary btn--wide" disabled={exiting !== null} onClick={() => setFlipped(true)}>
                Pokaż definicję <ArrowRight size={17} aria-hidden="true" />
              </button>
            ) : (
              <div className="rating-row">
                <button type="button" className="rating-btn rating-btn--review" disabled={exiting !== null} onClick={() => advance('review')}>
                  <RotateCcw size={18} aria-hidden="true" />
                  <span>
                    <strong>Do powtórki</strong>
                    <small>czeka na powtórkę</small>
                  </span>
                  <kbd>1</kbd>
                </button>
                <button type="button" className="rating-btn rating-btn--known" disabled={exiting !== null} onClick={() => advance('known')}>
                  <Check size={19} aria-hidden="true" />
                  <span>
                    <strong>Umiem</strong>
                    <small>powtórka za {nextInterval} dni</small>
                  </span>
                  <kbd>2</kbd>
                </button>
              </div>
            )}
            <div className="flash-controls-foot">
              <button type="button" className="text-button" disabled={exiting !== null} onClick={() => advance()}>
                Pomiń kartę
              </button>
              <span className="flash-shortcuts">
                <span>
                  <kbd>→</kbd> pomiń kartę
                </span>
                <button type="button" className="text-button" disabled={exiting !== null} onClick={() => startQueue(shuffleCards(queue))}>
                  <Shuffle size={14} aria-hidden="true" /> Wymieszaj
                </button>
              </span>
            </div>
          </div>
          <p className="flash-meta-line">
            {knownCount} opanowanych · {reviewCount} do powtórki w tej sesji
            {onlyReview ? ' · tryb powtórki' : ''}
          </p>
        </div>
      </div>
    )
  }

  if (mode === 'browse') {
    const activeSectionId = browseSection === 'all' ? null : (browseSection as SectionId)
    const search = normalize(query.trim())
    const filtered = flashcards.filter((card) => {
      if (activeSectionId && card.sectionId !== activeSectionId) return false
      const status = state.cardStatus[card.id] ?? 'new'
      if (browseStatus !== 'all' && status !== browseStatus) return false
      if (!search) return true
      const lesson = lessonById.get(card.lessonId)
      const haystack = normalize(`${card.term} ${card.definition} ${lesson?.title ?? ''} ${card.lessonId}`)
      return haystack.includes(search)
    })

    return (
      <div className="flash-page flash-page--browse">
        <div className="browse-head">
          <div>
            <button type="button" className="study-back study-back--dark" onClick={goHub}>
              <ChevronLeft size={17} aria-hidden="true" /> Wszystkie talie
            </button>
            <span className="eyebrow">Słownik pojęć</span>
            <h1>
              Przeglądaj <em>fiszki.</em>
            </h1>
            <p>Wszystkie pojęcia z 15 działów w jednym miejscu. Szukaj, filtruj i oznaczaj to, co już umiesz.</p>
          </div>
          <div className="browse-head-stat">
            <ProgressRing value={overallPercent} size={116} stroke={8} color="#D9A05B" track="rgba(23,63,53,0.1)">
              <span className="browse-ring-value">{overallPercent}%</span>
              <span className="browse-ring-label">opanowane</span>
            </ProgressRing>
            <span>
              {knownTotal} z {flashcards.length} pojęć
            </span>
          </div>
        </div>

        <div className="browse-toolbar">
          <label className="search-field">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Szukaj pojęcia, definicji lub lekcji…"
              aria-label="Szukaj fiszek"
            />
          </label>
          <label className="select-field">
            <span className="sr-only">Filtruj po dziale</span>
            <select value={browseSection} onChange={(event) => setBrowseSection(event.target.value)}>
              <option value="all">Wszystkie działy</option>
              {Array.from(sectionById.values()).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.id}. {item.shortTitle}
                </option>
              ))}
            </select>
          </label>
          <div className="status-filter" role="group" aria-label="Filtruj po statusie">
            {(
              [
                ['all', 'Wszystkie', flashcards.length],
                ['new', 'Nowe', unseenTotal],
                ['review', 'Do powtórki', reviewTotal],
                ['known', 'Opanowane', knownTotal],
              ] as const
            ).map(([value, label, count]) => (
              <button
                key={value}
                type="button"
                className={browseStatus === value ? 'is-active' : ''}
                onClick={() => setBrowseStatus(value)}
                aria-pressed={browseStatus === value}
              >
                {label} <span>{count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="browse-results-head">
          <span>
            {filtered.length} {filtered.length === 1 ? 'pojęcie' : filtered.length % 10 >= 2 && filtered.length % 10 <= 4 && (filtered.length % 100 < 12 || filtered.length % 100 > 14) ? 'pojęcia' : 'pojęć'}
            {activeSectionId ? ` · dział ${activeSectionId}` : ''}
          </span>
          {query && (
            <button type="button" className="text-button" onClick={() => setQuery('')}>
              Wyczyść wyszukiwanie
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="browse-empty">
            <Search size={26} aria-hidden="true" />
            <strong>Brak pojęć dla wybranych filtrów</strong>
            <p>Zmień frazę wyszukiwania albo wybierz inny dział lub status.</p>
          </div>
        ) : (
          <div className="browse-list">
            {filtered.map((card) => {
              const status = state.cardStatus[card.id]
              const cardSection = sectionById.get(card.sectionId)
              return (
                <article key={card.id} className="browse-card" style={{ ['--accent' as string]: cardSection?.accent ?? '#9D3F42', ['--soft' as string]: cardSection?.soft ?? '#F3E0E0' }}>
                  <div className="browse-card-main">
                    <div className="browse-card-meta">
                      <span className="browse-card-section">
                        <SectionIcon icon={cardSection?.icon ?? 'user'} size={13} /> Dział {card.sectionId} · {card.lessonId.replace('-', '.')}
                      </span>
                      {status === 'known' && <span className="status-pill status-pill--known">opanowane</span>}
                      {status === 'review' && <span className="status-pill status-pill--review">do powtórki</span>}
                      {!status && <span className="status-pill status-pill--new">nowe</span>}
                    </div>
                    <h2>{card.term}</h2>
                    <p>{card.definition}</p>
                  </div>
                  <div className="browse-card-actions">
                    <button
                      type="button"
                      className={`mark-btn ${status === 'review' ? 'is-active is-review' : ''}`}
                      onClick={() => {
                        if (status !== 'review') recordCard(card.id, 'review')
                      }}
                      aria-pressed={status === 'review'}
                    >
                      <RotateCcw size={15} aria-hidden="true" /> Do powtórki
                    </button>
                    <button
                      type="button"
                      className={`mark-btn ${status === 'known' ? 'is-active is-known' : ''}`}
                      onClick={() => {
                        if (status !== 'known') recordCard(card.id, 'known')
                      }}
                      aria-pressed={status === 'known'}
                    >
                      <Check size={15} aria-hidden="true" /> Umiem
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flash-page flash-page--hub">
      <header className="flash-hero">
        <div className="flash-hero-orbit" aria-hidden="true" />
        <div className="flash-hero-copy">
          <span className="hero-kicker">
            <Sparkles size={14} aria-hidden="true" /> Aktywna powtórka
          </span>
          <h1>
            Fiszki, które <em>zostają w głowie.</em>
          </h1>
          <p>
            {flashcards.length} pojęć z całego materiału. Przeglądaj definicje, odwracaj karty i oznaczaj to, co już umiesz — aplikacja zapamięta Twój postęp.
          </p>
          <div className="flash-hero-actions">
            <button type="button" className="btn btn--accent" onClick={() => startDeck({})}>
              <Play size={16} fill="currentColor" aria-hidden="true" /> Ucz się wszystkich
            </button>
            {dueTotal > 0 ? (
              <button type="button" className="btn btn--ghost-light" onClick={() => startDeck({ powtorka: '1' })}>
                <RotateCcw size={16} aria-hidden="true" /> Powtórka na dziś ({dueTotal})
              </button>
            ) : (
              <button type="button" className="btn btn--ghost-light" onClick={() => setSearchParams({ tryb: 'przegladaj' })}>
                <Search size={16} aria-hidden="true" /> Przeglądaj pojęcia
              </button>
            )}
          </div>
        </div>
        <div className="flash-hero-stats">
          <ProgressRing value={overallPercent} size={154} stroke={10} color="#E0A45C" track="rgba(255,255,255,0.13)">
            <span className="hero-ring-value">{overallPercent}%</span>
            <span className="hero-ring-caption">talii opanowane</span>
          </ProgressRing>
          <div className="flash-hero-numbers">
            <div>
              <strong>{knownTotal}</strong>
              <span>umiem</span>
            </div>
            <div>
              <strong>{reviewTotal}</strong>
              <span>do powtórki</span>
            </div>
            <div>
              <strong>{unseenTotal}</strong>
              <span>nowe</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flash-tabs">
        <button type="button" className="is-active">
          <Layers size={16} aria-hidden="true" /> Talie
        </button>
        <button type="button" onClick={() => setSearchParams({ tryb: 'przegladaj' })}>
          <Search size={16} aria-hidden="true" /> Przeglądaj pojęcia
        </button>
        <span className="flash-tabs-info">
          {dueTotal > 0 ? `${dueTotal} pojęć czeka na powtórkę` : 'Wszystko gotowe do nauki'}
        </span>
      </div>

      <section className="deck-section">
        <div className="section-heading-row">
          <div>
            <span className="eyebrow">Wybierz talię</span>
            <h2>Ucz się całego materiału albo jednego działu</h2>
          </div>
        </div>

        <div className="deck-grid">
          <article className="deck-card deck-card--all" style={{ ['--i' as string]: 0 }}>
            <div className="deck-card-head">
              <span className="deck-card-icon deck-card-icon--light">
                <Layers size={21} aria-hidden="true" />
              </span>
              <span className="deck-card-count">{flashcards.length} pojęć</span>
            </div>
            <h3>Cała talia</h3>
            <p>Wszystkie działy od I do XV w jednej sesji. Dobre na powtórkę przed próbną maturą.</p>
            <div className="deck-card-progress">
              <div>
                <span>{knownTotal} opanowanych</span>
                <strong>{overallPercent}%</strong>
              </div>
              <ProgressBar value={overallPercent} color="#D9A05B" height={5} dark />
            </div>
            <div className="deck-card-actions">
              <button type="button" className="btn btn--accent btn--sm" onClick={() => startDeck({})}>
                <Play size={15} fill="currentColor" aria-hidden="true" /> Ucz się
              </button>
              {dueTotal > 0 && (
                <button type="button" className="btn btn--ghost-light btn--sm" onClick={() => startDeck({ powtorka: '1' })}>
                  Powtórka ({dueTotal})
                </button>
              )}
            </div>
          </article>

          {Array.from(sectionById.values()).map((item, index) => {
            const cards = getSectionCards(item.id)
            const known = cards.filter((card) => state.cardStatus[card.id] === 'known').length
            const review = cards.filter((card) => state.cardStatus[card.id] === 'review').length
            const due = cards.filter((card) => dueCardIds.has(card.id)).length
            const percent = cards.length ? Math.round((known / cards.length) * 100) : 0
            return (
              <article key={item.id} className="deck-card" style={{ ['--accent' as string]: item.accent, ['--soft' as string]: item.soft, ['--i' as string]: Math.min(index + 1, 8) }}>
                <div className="deck-card-head">
                  <span className="deck-card-icon">
                    <SectionIcon icon={item.icon} size={20} />
                  </span>
                  <span className="deck-card-roman">{item.id}</span>
                  <span className="deck-card-count">{cards.length} pojęć</span>
                </div>
                <h3>{item.shortTitle}</h3>
                <p>{item.description}</p>
                <div className="deck-card-progress">
                  <div>
                    <span>
                      {known} opanowanych{review > 0 ? ` · ${review} do powtórki` : ''}
                    </span>
                    <strong>{percent}%</strong>
                  </div>
                  <ProgressBar value={percent} color={item.accent} height={5} />
                </div>
                <div className="deck-card-actions">
                  <button type="button" className="btn btn--soft btn--sm" onClick={() => startDeck({ dzial: item.id })}>
                    <Play size={14} fill="currentColor" aria-hidden="true" /> Ucz się
                  </button>
                  {due > 0 && (
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => startDeck({ dzial: item.id, powtorka: '1' })}>
                      Powtórka ({due})
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="flash-tip">
        <div className="flash-tip-icon">
          <Sparkles size={22} aria-hidden="true" />
        </div>
        <div>
          <span className="eyebrow">Jak uczyć się z fiszek?</span>
          <h2>Najpierw próbuj sobie przypomnieć, dopiero potem odwracaj.</h2>
          <p>
            Przeczytaj pojęcie, powiedz definicję na głos i dopiero wtedy sprawdź odpowiedź. Karty „do powtórki” od razu czekają w kolejce powtórki, a karty „umiem” wracają po 3, 7, 14, 30 i 60 dniach. Im lepiej znasz pojęcie, tym rzadziej trzeba je powtarzać.
          </p>
        </div>
        <Link to="/egzamin" className="text-link">
          Zobacz, jak wygląda egzamin <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </section>
    </div>
  )
}

function StudyEmpty({
  title,
  text,
  onBack,
  secondary,
}: {
  title: string
  text: string
  onBack: () => void
  secondary?: { label: string; onClick: () => void }
}) {
  return (
    <div className="study-empty">
      <span className="summary-badge summary-badge--soft">
        <Layers size={28} aria-hidden="true" />
      </span>
      <span className="eyebrow">Fiszki</span>
      <h1>{title}</h1>
      <p>{text}</p>
      <div className="summary-actions">
        {secondary && (
          <button type="button" className="btn btn--primary" onClick={secondary.onClick}>
            {secondary.label}
          </button>
        )}
        <button type="button" className="btn btn--outline" onClick={onBack}>
          Wróć do talii
        </button>
      </div>
    </div>
  )
}