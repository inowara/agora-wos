import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Layers,
  ListChecks,
  PenLine,
  RotateCcw,
  ShieldCheck,
  Target,
  Trash2,
} from 'lucide-react'
import { allLessons, flashcards, sections } from '../data'
import { useProgress } from '../context/ProgressContext'
import { useDocumentTitle } from '../components/ui'

const sources = [
  {
    title: 'Dz.U. 2024 poz. 1019',
    subtitle: 'Rozporządzenie Ministra Edukacji z 28 czerwca 2024 r. — załącznik nr 1, podstawa programowa WOS (zakres rozszerzony)',
    url: 'https://dziennikustaw.gov.pl/D2024000101901.pdf',
  },
  {
    title: 'CKE — wymagania egzaminacyjne z WOS',
    subtitle: 'Wyciąg z Dziennika Ustaw: wymagania ogólne i szczegółowe dla liceum od 2025/2026 i technikum od 2026/2027',
    url: 'https://cke.gov.pl/images/_KOMUNIKATY/podstawa/20240828%20Podstawa%20opublikowana%20DzU%20Za%C5%82_1%20WoS.pdf',
  },
  {
    title: 'CKE — Informator o egzaminie maturalnym z WOS',
    subtitle: 'Formuła 2023, liceum od 2025/2026 i technikum od 2026/2027: opis egzaminu, przykładowe zadania i zasady oceniania',
    url: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/2024/Informator_EMod2025_Wos.pdf',
  },
  {
    title: 'CKE — wszystkie informatory',
    subtitle: 'Strona zbiorcza CKE z aktualnymi informatorami maturalnymi w Formule 2023',
    url: 'https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/informatory',
  },
]

export function ExamPage() {
  useDocumentTitle('O egzaminie')
  const { state, resetProgress, streak } = useProgress()
  const [resetDone, setResetDone] = useState(false)
  const completed = state.completedLessons.length
  const known = Object.values(state.cardStatus).filter((status) => status === 'known').length

  const handleReset = () => {
    if (!window.confirm('Na pewno wyczyścić cały postęp? Tej operacji nie można cofnąć.')) return
    resetProgress()
    setResetDone(true)
    window.setTimeout(() => setResetDone(false), 4000)
  }

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'agora-wos-postep.json'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="page exam-page">
      <header className="exam-hero">
        <div className="exam-hero-copy">
          <span className="eyebrow eyebrow--light">Informator CKE · podstawa programowa 2024</span>
          <h1>
            Matura z WOS-u <em>bez niespodzianek.</em>
          </h1>
          <p>
            Wiedza o społeczeństwie to przedmiot dodatkowy, zdawany wyłącznie na poziomie rozszerzonym. Poniżej najważniejsze ustalenia z informatora CKE i rozporządzenia — bez rzeczy, których nie musisz pamiętać na pamięć.
          </p>
          <div className="exam-hero-tags">
            <span>
              <CalendarDays size={14} aria-hidden="true" /> 12 maja 2027, godz. 9:00
            </span>
            <span>
              <Clock size={14} aria-hidden="true" /> 180 minut
            </span>
            <span>
              <Target size={14} aria-hidden="true" /> 50 punktów
            </span>
          </div>
        </div>
        <div className="exam-hero-mark" aria-hidden="true">
          <span>WOS</span>
          <small>matura 2027</small>
        </div>
      </header>

      <div className="exam-facts">
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <Clock size={20} aria-hidden="true" />
          </span>
          <strong>180 min</strong>
          <span>tyle trwa część pisemna (może zostać wydłużona przy dostosowaniach)</span>
        </div>
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <Target size={20} aria-hidden="true" />
          </span>
          <strong>50 pkt</strong>
          <span>maksymalny wynik w arkuszu dla większości zdających (Formuła 2023, wos 22)</span>
        </div>
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <Layers size={20} aria-hidden="true" />
          </span>
          <strong>{sections.length} działów</strong>
          <span>wymagania szczegółowe z zakresu rozszerzonego</span>
        </div>
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <ListChecks size={20} aria-hidden="true" />
          </span>
          <strong>{allLessons.length} wymagań</strong>
          <span>każde ma w Agorze osobną lekcję i fiszki</span>
        </div>
        <div className="exam-fact">
          <span className="exam-fact-icon">
            <CalendarDays size={20} aria-hidden="true" />
          </span>
          <strong>12 maja 2027</strong>
          <span>termin główny; termin dodatkowy — 7 czerwca 2027, godz. 9:00</span>
        </div>
      </div>

      <div className="exam-layout">
        <div className="exam-main">
          <section className="exam-section">
            <span className="eyebrow">Struktura arkusza</span>
            <h2>Co znajdziesz w arkuszu?</h2>
            <p>
              Arkusz składa się z <strong>wiązek zadań</strong> (od dwóch do czterech zadań wokół wspólnego materiału źródłowego), zadań pojedynczych oraz <strong>jednego zadania rozszerzonej odpowiedzi</strong>. Materiałami źródłowymi są teksty prawne i publicystyczne, dane statystyczne, wykresy, mapy, schematy i rysunki.
            </p>
            <div className="exam-structure">
              <div className="structure-block structure-block--wide">
                <span className="structure-label">Część I</span>
                <strong>Zadania testowe i krótkiej odpowiedzi</strong>
                <p>W zamkniętych wybierasz odpowiedź, oceniasz prawda/fałsz lub dobierasz. W otwartych uzupełniasz luki, podajesz nazwy, liczby albo piszesz krótkie uzasadnienie, porównanie lub wyjaśnienie.</p>
              </div>
              <div className="structure-block structure-block--accent">
                <span className="structure-label">Część II</span>
                <strong>Jedno zadanie rozszerzonej odpowiedzi</strong>
                <p>Rozważenie tezy, porównanie stanowisk albo wypowiedź publicystyczna (np. wystąpienie, artykuł) — za <strong>5 albo 7 punktów</strong>.</p>
              </div>
            </div>
            <div className="table-wrap">
              <table className="lesson-table exam-table">
                <thead>
                  <tr>
                    <th>Typ zadania</th>
                    <th>Forma</th>
                    <th>Punktacja</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Zamknięte</td>
                    <td>wielokrotny wybór, prawda–fałsz, dobieranie</td>
                    <td>0–1 lub 0–2 pkt</td>
                  </tr>
                  <tr>
                    <td>Otwarte — luka</td>
                    <td>uzupełnienie zdania lub tekstu wyrazem, nazwą, liczbą</td>
                    <td>0–1 lub 0–2 pkt</td>
                  </tr>
                  <tr>
                    <td>Otwarte — krótka odpowiedź</td>
                    <td>podanie nazw, nazwisk, liczb; uzasadnienie, porównanie, wyjaśnienie</td>
                    <td>0–1 lub 0–2 pkt</td>
                  </tr>
                  <tr>
                    <td>Rozszerzona odpowiedź</td>
                    <td>wypowiedź argumentacyjna na podstawie materiału i wiedzy własnej</td>
                    <td>0–5 lub 0–7 pkt</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="exam-section">
            <span className="eyebrow">Wypowiedź argumentacyjna</span>
            <h2>5 czy 7 punktów? Liczą się aspekty i forma</h2>
            <p>
              W zadaniu rozszerzonej odpowiedzi trzeba zrealizować <strong>dwa aspekty tematu</strong> (za 5 pkt) albo <strong>trzy aspekty</strong> (za 7 pkt), a przy tym zachować właściwą formę, strukturę i logikę wywodu. Maksymalną punktację można uzyskać także za rozwiązanie inne niż przykładowe, jeśli jest merytorycznie poprawne i zgodne z poleceniem.
            </p>
            <div className="essay-grid">
              <div className="essay-card">
                <span className="essay-card-label">Zadanie za 5 pkt</span>
                <strong>2 aspekty tematu</strong>
                <p>5 pkt — oba aspekty w pełni + poprawna forma, struktura i logika. 4 pkt — jeden aspekt w pełni, drugi częściowo albo oba w pełni bez pełnej formy. 3 pkt — oba częściowo lub jeden w pełni, drugi częściowo.</p>
              </div>
              <div className="essay-card essay-card--accent">
                <span className="essay-card-label">Zadanie za 7 pkt</span>
                <strong>3 aspekty tematu</strong>
                <p>7 pkt — trzy aspekty w pełni + poprawna forma, struktura i logika. 6 pkt — dwa w pełni, trzeci częściowo albo trzy w pełni bez pełnej formy. 5 pkt — dwa w pełni i jeden częściowo albo jeden w pełni i dwa częściowo.</p>
              </div>
            </div>
            <div className="essay-plan">
              <h3>Plan, który porządkuje każdą wypowiedź</h3>
              <ol>
                <li>
                  <span>1</span>
                  <div>
                    <strong>Wstęp i teza</strong>
                    <p>Nawiąż do materiału źródłowego i sformułuj własne stanowisko wobec problemu.</p>
                  </div>
                </li>
                <li>
                  <span>2</span>
                  <div>
                    <strong>Argumenty z wiedzą i źródłem</strong>
                    <p>Każdy aspekt to osobny akapit: twierdzenie → wyjaśnienie mechanizmu → przykład z materiału lub własnej wiedzy.</p>
                  </div>
                </li>
                <li>
                  <span>3</span>
                  <div>
                    <strong>Kontrargument lub drugie spojrzenie</strong>
                    <p>Pokaż ograniczenia swojego stanowiska albo alternatywną interpretację — to podnosi jakość rozumowania.</p>
                  </div>
                </li>
                <li>
                  <span>4</span>
                  <div>
                    <strong>Wnioski</strong>
                    <p>Wróć do tezy i odpowiedz wprost na polecenie. Nie wprowadzaj nowych wątków.</p>
                  </div>
                </li>
              </ol>
            </div>
          </section>

          <section className="exam-section">
            <span className="eyebrow">Zakres materiału</span>
            <h2>15 działów w kolejności Dziennika Ustaw</h2>
            <p>Kliknij dział, żeby przejść do jego lekcji. Kolejność jest dokładnie taka jak w załączniku nr 1 do rozporządzenia z 2024 r.</p>
            <div className="exam-sections">
              {sections.map((section) => (
                <Link key={section.id} to={`/dzial/${section.id}`} className="exam-section-chip" style={{ ['--accent' as string]: section.accent, ['--soft' as string]: section.soft }}>
                  <span>{section.id}</span>
                  {section.shortTitle}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>

          <section className="exam-section">
            <span className="eyebrow">Źródła</span>
            <h2>Skąd pochodzą treści w Agorze?</h2>
            <div className="source-list">
              {sources.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="source-card">
                  <span className="source-icon">
                    <FileText size={20} aria-hidden="true" />
                  </span>
                  <span className="source-copy">
                    <strong>{source.title}</strong>
                    <span>{source.subtitle}</span>
                  </span>
                  <ExternalLink size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="exam-footnote">
              Stan prawny i dane o egzaminie: 29 grudnia 2026 r. Termin matury 2027 pochodzi z komunikatu dyrektora CKE z 20 sierpnia 2026 r. w sprawie harmonogramu egzaminów. Przed egzaminem sprawdź komunikaty CKE na rok, w którym podchodzisz do matury.
            </p>
          </section>
        </div>

        <aside className="exam-side">
          <section className="side-panel side-panel--dark">
            <span className="eyebrow eyebrow--light">Twoje dane</span>
            <h2>Postęp zostaje w tej przeglądarce</h2>
            <p>Agora nie ma konta ani serwera. Ukończone lekcje, oceny fiszek i seria dni są zapisywane wyłącznie w pamięci lokalnej Twojej przeglądarki.</p>
            <div className="side-panel-stats">
              <div>
                <strong>{completed}</strong>
                <span>lekcji ukończonych</span>
              </div>
              <div>
                <strong>{known}</strong>
                <span>fiszek opanowanych</span>
              </div>
              <div>
                <strong>{streak}</strong>
                <span>dni serii</span>
              </div>
            </div>
            <div className="side-panel-actions">
              <button type="button" className="btn btn--ghost-light btn--sm" onClick={handleExport}>
                <Download size={15} aria-hidden="true" /> Eksportuj postęp
              </button>
              <button type="button" className="btn btn--ghost-light btn--sm btn--danger-ghost" onClick={handleReset}>
                <Trash2 size={15} aria-hidden="true" /> Wyczyść postęp
              </button>
            </div>
            {resetDone && (
              <p className="reset-note" role="status">
                <CheckCircle2 size={15} aria-hidden="true" /> Postęp został wyczyszczony.
              </p>
            )}
          </section>

          <section className="side-panel">
            <span className="eyebrow">Jak pracować z Agorą</span>
            <h2>Plan na jedną sesję</h2>
            <ol className="mini-plan">
              <li>
                <span>
                  <BookOpen size={16} aria-hidden="true" />
                </span>
                <div>
                  <strong>1 lekcja</strong>
                  <p>Przeczytaj tekst i wymaganie z Dziennika Ustaw. Zatrzymaj się przy tabeli i calloutach.</p>
                </div>
              </li>
              <li>
                <span>
                  <Layers size={16} aria-hidden="true" />
                </span>
                <div>
                  <strong>Fiszki z lekcji</strong>
                  <p>Odpowiedz na głos, zanim odwrócisz kartę. „Do powtórki” nie jest porażką — to informacja.</p>
                </div>
              </li>
              <li>
                <span>
                  <PenLine size={16} aria-hidden="true" />
                </span>
                <div>
                  <strong>Pytanie kontrolne</strong>
                  <p>Spróbuj odpowiedzieć własnymi słowami, dopiero potem pokaż przykładową odpowiedź.</p>
                </div>
              </li>
            </ol>
          </section>

          <section className="side-panel side-panel--quote">
            <ShieldCheck size={22} aria-hidden="true" />
            <p>„Nie ucz się pod arkusz. Ucz się rozumieć mechanizmy — arkusz sprawdzi, czy potrafisz je zastosować do nowego materiału.”</p>
            <Link to="/lekcja/I-1" className="text-link">
              Zacznij od lekcji I.1 <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  )
}