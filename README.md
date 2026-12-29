# Agora — matura z WOS-u

Aplikacja webowa do nauki do matury rozszerzonej z wiedzy o społeczeństwie. Cały materiał jest ułożony **dokładnie w kolejności wymagań szczegółowych** z załącznika nr 1 do rozporządzenia Ministra Edukacji z 28 czerwca 2024 r. (Dz.U. 2024 poz. 1019):

- **15 działów** (I–XV),
- **128 lekcji** — każda lekcja to jedno wymaganie szczegółowe z Dziennika Ustaw, z pełną treścią podręcznikową, pytaniem kontrolnym i pojęciami,
- **255 fiszek** z pojęć, z podziałem na działy i lekcje,
- postęp zapisywany wyłącznie w `localStorage` przeglądarki (bez konta i serwera).

## Funkcje

- **Pulpit** — postęp całości, seria dni nauki, „Twój plan na dziś” (następna lekcja, fiszki, egzamin), mapa 15 działów.
- **Działy** — lista wszystkich działów z postępem, podglądem lekcji i skrótem do fiszek działu.
- **Dział** — hero działu, lista lekcji w kolejności podstawy programowej, pager do sąsiednich działów.
- **Lekcja** — widok podręcznikowy: lead, ramka „Podstawa programowa” z dosłownym wymaganiem i numerem punktu, treść z sekcjami, tabelami, listami i calloutami („Zapamiętaj”, „Na maturze”, „Przykład”, „Uwaga”), pytanie kontrolne z próbą odpowiedzi własnymi słowami (opcjonalna notatka pokazywana obok przykładowej odpowiedzi), pojęcia z lekcji, oznaczanie jako przerobione. Po lewej rail z lekcjami działu — aktywna lekcja ma tło w kolorze działu, wypełnioną plakietkę numeru, etykietę „Teraz” i `aria-current="page"`; po prawej spis treści (aktywny nagłówek śledzony przez `IntersectionObserver`) i skrót do fiszek. Na wąskich ekranach breadcrumb „Działy / Dział III · Wspólnoty” i rozwijany spis lekcji działu. Tekst ma stałą miarę 544 px (60–73 znaki w linii).
- **Fiszki**:
  - hub z talią „Cała talia”, 15 taliami działów, trybem powtórki i przeglądarką pojęć,
  - nauka z animowaną kartą 3D (spacja/Enter odwraca, `1` = do powtórki, `2` = umiem, `→` = pomiń, „Wymieszaj”), pasek postępu, podsumowanie sesji z powtórką nieopanowanych,
  - **rozłożone powtórki**: „Umiem” planuje powrót karty po 3, 7, 14, 30 i 60 dniach, „Do powtórki” od razu czeka w kolejce powtórki; „Powtórka na dziś (N)” w hubie i na pulpicie zbiera karty do powtórki oraz karty „umiem”, którym minął termin; przyciski oceny pokazują najbliższy termin,
  - na telefonie podpowiedzi klawiaturowe są ukryte, a przyciski ocen mieszczą się nad dolną nawigacją,
  - przeglądanie: wyszukiwanie po pojęciu, definicji, lekcji i numerze wymagania, filtr działu i statusu, ręczne oznaczanie „umiem / do powtórki”.
- **O egzaminie** — struktura arkusza według informatora CKE, punktacja zadań (w tym wypowiedź pisemna za 5 i 7 pkt), plan wypowiedzi, terminy matury 2027, źródła, eksport postępu do JSON i czyszczenie danych.
- **Dostępność i UX** — kontrast tekstu zgodny z WCAG AA (4,5:1 / 3:1), cele dotykowe ≥44 px na telefonie i ≥24 px na desktopie, link „Przejdź do treści” (pierwszy Tab), wyraźny pierścień fokusu także na ciemnych powierzchniach, breadcrumbs na telefonie, `prefers-reduced-motion` respektowane globalnie.
- **Warstwa ruchu** — wejście stron i kierunkowe przejścia między działami i lekcjami (także przyciskami „Poprzednia”/„Następna”: do przodu wsuwa się z prawej, do tyłu z lewej), kaskadowe pojawianie się kart i list, rysujące się pierścienie postępu i paski, unoszące się orbity w hero, animacja 3D karty fiszki z odkrywaniem definicji, wylot karty w stronę oceny („Umiem” w prawo, „Do powtórki” w lewo) z unoszącym się znacznikiem, podświetlenie bloków lekcji przy przewijaniu (scroll-driven, progresywne), mikrointerakcje hover. Wszystko wyłączane przez `prefers-reduced-motion`.

## Stos i struktura

Vite 8, React 19, TypeScript 5.9, React Router 7, lucide-react, lokalne fonty Fraunces i Plus Jakarta Sans (`@fontsource-variable`). Testy: Vitest. Weryfikacja E2E: Playwright (Chromium).

```
src/
  data/
    types.ts            typy lekcji i fiszek
    sections-meta.ts    metadane 15 działów (kolory, ikony, opisy)
    sections/           treści lekcji i fiszek działów (s01–s15, działy VI–XV mają fiszki w tym samym pliku)
    cards-01-05.ts      fiszki działów I–V
    index.ts            indeks: sekcje, lekcje, fiszki, pomocnicze funkcje
    curriculum.test.ts  testy spójności danych i logiki postępu
  lib/progress.ts       model postępu, localStorage, seria dni, losowanie
  context/ProgressContext.tsx
  components/           AppShell, LessonContent (parser treści), ui
  pages/                DashboardPage, SectionsPage, SectionPage, LessonPage, FlashcardsPage, ExamPage
  styles.css            kompletny arkusz stylów (tokeny, layout, komponenty, RWD ≤1380/1220/1100/960/790/700/520 px)
research/               źródła (Dz.U., CKE, Konstytucja) i brief treściowy
scripts/                verify.mjs, verify-extra.mjs, verify-motion.mjs, verify-ux.mjs, check-official.mjs
docs/                   CURRENT_STATE.md, research/2026-12-29-ux-nauka/report.md (przegląd UX i źródeł)
screenshots/            zrzuty z weryfikacji E2E i raporty JSON
```

## Uruchomienie

```bash
npm install
npm run dev       # serwer developerski Vite → http://localhost:4173/agora-wos/
npm run build     # tsc --noEmit && vite build + postbuild dla GitHub Pages (do dist/)
npm run preview   # podgląd produkcyjnego builda na http://localhost:4173/agora-wos/
npm run check     # typy + testy jednostkowe (Vitest)
```

Strona jest budowana z prefiksem `/agora-wos/` (bo działa jako projekt na GitHub Pages). Do lokalnego podglądu pod adresem `/` można go nadpisać: `VITE_BASE=/ npm run build` (w PowerShell: `$env:VITE_BASE='/'; npm run build`).

## Publikacja (GitHub Pages)

Strona: <https://inowara.github.io/agora-wos/> · repozytorium: <https://github.com/inowara/agora-wos>

- Publikacja jest automatyczna: każdy push do gałęzi `main` uruchamia workflow `.github/workflows/deploy.yml` (`npm ci` → `npm run check` → `npm run build` → `actions/deploy-pages`). Źródłem Pages jest **GitHub Actions**.
- `postbuild` (`scripts/pages-postbuild.mjs`) przygotowuje `dist/` pod hosting statyczny: dla 146 tras (3 strony, 15 działów, 128 lekcji) tworzy katalogi z kopią `index.html`, dzięki czemu bezpośrednie linki (np. `/agora-wos/lekcja/III-3`) i odświeżenie strony dostają kod 200; dodatkowo kopiuje `index.html` do `404.html` (nieznane adresy wracają na pulpit) i dodaje `.nojekyll`.
- `base` w `vite.config.ts` (`/agora-wos/`) i `basename` routera w `src/App.tsx` (z `import.meta.env.BASE_URL`) muszą odpowiadać nazwie repozytorium. Po zmianie nazwy repozytorium zmień `base` (albo ustaw `VITE_BASE`) i wypchnij zmiany.

## Weryfikacja

```bash
npm run check
npm run build
npm run preview            # w osobnym terminalu
npm run verify             # 45 sprawdzeń UI: pulpit, działy, lekcja, fiszki, egzamin, mobile
npm run verify:extra       # 46 sprawdzeń: wszystkie 128 lekcji, listy, sesja fiszek, eksport/reset
npm run verify:motion      # 35 sprawdzeń animacji: wejścia, flip 3D, wylot karty, feedback, scroll reveal, przejścia lekcji/działów, reduced motion
npm run verify:ux          # 39 sprawdzeń UX: kontrast WCAG AA (desktop + mobile), miara tekstu, stan aktywny lekcji, pytanie kontrolne, skip link, harmonogram powtórek, cele dotykowe 44 px, układ mobilny, overflow 320–1440 px
node scripts/check-official.mjs   # porównanie 128 pól `official` z tekstem Dz.U. 2024 poz. 1019
```

Wszystkie skrypty `verify*` domyślnie łączą się z `http://localhost:4173`; dla builda z prefiksem `/agora-wos/` ustaw `BASE_URL=http://localhost:4173/agora-wos` (albo zbuduj z `VITE_BASE=/`). Skrypty zapisują zrzuty i raporty JSON w `screenshots/`.

Wynik ostatniego przebiegu (29 grudnia 2026): `check` — 13/13 testów, `build` — OK, `verify` — 45/45, `verify:extra` — 46/46 (128 lekcji bez błędów renderowania, 0 błędów konsoli), `verify:motion` — 35/35, `verify:ux` — 39/39, `check-official` — 128/128 zgodnych. Przegląd UX z omówieniem dowodów, hipotez i ograniczeń: `docs/research/2026-12-29-ux-nauka/report.md`.

## Źródła treści

- **Dz.U. 2024 poz. 1019** — Rozporządzenie Ministra Edukacji z 28 czerwca 2024 r. zmieniające rozporządzenie w sprawie podstawy programowej, załącznik nr 1 (WOS, zakres rozszerzony). <https://dziennikustaw.gov.pl/D2024000101901.pdf>
- **CKE — Informator o egzaminie maturalnym z WOS** (Formuła 2023, liceum od 2025/2026, technikum od 2026/2027). <https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/2024/Informator_EMod2025_Wos.pdf>
- **Konstytucja Rzeczypospolitej Polskiej z 2 kwietnia 1997 r.** oraz teksty ustaw przywoływane w lekcjach.

Stan faktyczny i prawny treści: **29 grudnia 2026 r.** (m.in. Prezydent RP Karol Nawrocki, premier Donald Tusk, marszałek Sejmu Włodzimierz Czarzasty, marszałek Senatu Małgorzata Kidawa-Błońska; terminy matury 2027 z komunikatu dyrektora CKE z 20 sierpnia 2026 r.; matura z WOS-u 12 maja 2027, 180 minut, 50 punktów). Przed egzaminem sprawdź najnowsze komunikaty CKE.

## Dane i postęp

- Postęp trzymany jest w `localStorage` pod kluczem `agora-wos-progress-v1`: `completedLessons`, `cardStatus` (`known` / `review`), `schedule` (termin powtórki każdej ocenionej fiszki: `due`, `interval`, `reps` — po `known` odstępy 3/7/14/30/60 dni, po `review` karta jest od razu w kolejce powtórki, `due` = dziś), `lastLessonId`, `activity` (dziennik lekcji i fiszek), `sessions`.
- `loadProgress` odporne jest na uszkodzony JSON i nieznane wartości (w tym błędne wpisy `schedule`); starsze zapisy bez `schedule` ładują się bez błędu. Postęp można wyeksportować i wyczyścić na stronie „O egzaminie”.
- Fiszki: 255 pojęć; każda lekcja ma co najmniej jedną fiszkę (test w `curriculum.test.ts`).