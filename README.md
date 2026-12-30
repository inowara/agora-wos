# Agora — matura z WOS-u

Aplikacja webowa do nauki do matury rozszerzonej z wiedzy o społeczeństwie. Cały materiał jest ułożony **dokładnie w kolejności wymagań szczegółowych** z załącznika nr 1 do rozporządzenia Ministra Edukacji z 28 czerwca 2024 r. (Dz.U. 2024 poz. 1019):

- **15 działów** (I–XV),
- **128 lekcji** — każda lekcja to jedno wymaganie szczegółowe z Dziennika Ustaw, z pełną treścią podręcznikową, pytaniem kontrolnym i pojęciami,
- **255 fiszek** z pojęć, z podziałem na działy i lekcje,
- **Atlas** — 8 interaktywnych map (wyznania w Polsce, języki pomocnicze, UE, NATO, OBWE, ONZ, Rada Bezpieczeństwa ONZ, siedziby instytucji) oraz zdjęcia i sylwetki obecnych i historycznych władz RP,
- **Zadania** — 1 493 zadania z arkuszy CKE (poziom rozszerzony, lata 2014–2026) w 14 działach, z materiałami źródłowymi, rozwiązaniami krok po kroku, wyszukiwarką, filtrami i postępem,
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
- **Atlas** (zakładka `/atlas`):
  - **Wyznania w Polsce** — interaktywna mapa 380 powiatów na danych GUS NSP 2021: tryb „Katolicyzm” (odsetek katolików obrządku łacińskiego wśród osób odpowiadających na pytanie o wyznanie, 6 klas zgodnych z mapą 4.4 publikacji GUS) i tryb „Mniejszości” (34 powiaty, w których największa mniejszość wyznaniowa ma ≥1% mieszkańców, z podziałem na prawosławie, protestantyzm, grekokatolicyzm, mariawityzm, polskokatolicyzm i Świadków Jehowy) oraz 5 punktów na mapie (Bohoniki i Kruszyniany, Grabarka, Wisła, Płock, Olsztyn). Kliknięcie powiatu pokazuje dokładne dane: odsetek katolików, odsetek odpowiadających i trzy największe mniejszości.
  - **Języki pomocnicze** — mapa 380 powiatów z **13 powiatami (33 gminy)**, w których wprowadzono język pomocniczy: niemiecki (22 gminy w 7 powiatach woj. opolskiego), białoruski (5 gmin — powiaty hajnowski i bielski), kaszubski (5 gmin — powiaty kartuski, wejherowski i bytowski), litewski (1 gmina — Puńsk, powiat sejneński). Kliknięcie powiatu pokazuje gminy z datami wpisu do Urzędowego Rejestru Gmin (MSWiA); legenda z liczbami, lista 13 powiatów, źródło i podstawa prawna (ustawa z 6 stycznia 2005 r., warunek 20% mieszkańców gminy).
  - **Organizacje** — mapy Europy (UE — 27 państw, NATO — 32 państwa) i świata (OBWE — 57 państw, ONZ — 193 państwa, Rada Bezpieczeństwa ONZ — 5 stałych + 10 niestałych w 2026 r., z podziałem na kadencje). Klikalne są wszystkie państwa (także spoza organizacji), z listą państw, legendą, faktami i ciekawostkami (np. Polska w UE od 1 maja 2004 r., w NATO od 12 marca 1999 r.). Stan: grudzień 2026 r.
  - **Instytucje** — 10 miast na mapie Europy + Nowy Jork poza mapą: Bruksela (Komisja Europejska, Rada UE, Rada Europejska, Parlament Europejski, kwatera NATO), Strasburg, Luksemburg, Frankfurt, Haga (MTS, MTK, Europol, Eurojust, OPCW), Mons (SHAPE), Genewa, Wiedeń, Paryż, Rzym, Nowy Jork.
  - **Ludzie władzy** — zdjęcia i sylwetki (funkcja, data, konstytucyjna rola, zdjęcie z autorem i licencją): Prezydenta RP Karola Nawrockiego, premiera Donalda Tuska, marszałka Sejmu Włodzimierza Czarzastego i marszałka Senatu Małgorzaty Kidawy-Błońskiej oraz osób rządzących przy wejściu Polski do NATO (12 marca 1999: Aleksander Kwaśniewski, Jerzy Buzek) i UE (1 maja 2004: Aleksander Kwaśniewski, Leszek Miller, Marek Belka).
    - Atlas jest ładowany osobnym pakietem (`React.lazy`), a dane geograficzne (TopoJSON państw z `world-atlas` i uproszczone granice powiatów) są pobierane jako pliki statyczne (`?url`) dopiero po wejściu na zakładkę.
- **Zadania** (zakładka `/zadania`):
  - **baza 1 493 zadań CKE** (poziom rozszerzony; Formuła 2023 i 2015; arkusze 2014–2026) w **14 działach** — układ jak na `conamature.pl/wos/dzialy` (Dobro wspólne → Świat po 1989 roku; odpowiadają działom II–XV w Agorze). Typy: 1 173 otwarte, 304 zamknięte, 16 „wybór z uzasadnieniem”.
  - **Przegląd działów**: kolorowe karty w siatce 2 kolumn (inny układ niż lista w „Działach”) — nagłówek w kolorze działu z numerem rzymskim i ikoną, tytuł, opis, duża liczba zadań, plakietki typów i lat arkuszy oraz pasek postępu ze statusem („0 z 125 zadań”, „w toku · 1 z 125 zadań”, „ukończony”).
  - **Widok działu**: duże ciemnozielone hero z tytułem, opisem, tagami (liczba zadań, typy, lata arkuszy) i pierścieniem postępu (`ProgressRing`), pasek wyszukiwarki (odporny na brak polskich znaków diakrytycznych), filtry typów z licznikami, siatka nowoczesnych kart zadań (numer, typ, punktacja, arkusz, fragment treści, „Rozwiąż zadanie →”), doładowywanie po 30 zadań („Pokaż więcej”) i stan pusty z czyszczeniem filtrów.
  - **Widok zadania**: pełna treść zadania z materiałem źródłowym (tabele, listy, luki, warianty A/B/C, 395 obrazków WebP w `public/zadania-img/`, wzory matematyczne jako MathML), pole „Twoja odpowiedź” (nie jest zapisywane), przycisk „Oznacz jako zrobione” (localStorage `agora-wos-zadania-v1`: `done` + `sections`), rozwijane **„Rozwiązanie krok po kroku”** (kroki, przykładowa odpowiedź, „Za co są punkty”, „Najczęstszy błąd”) oraz pager poprzednie/następne.
  - Każdy dział to osobny plik JSON pobierany leniwie (`?url`), a strona jest ładowana przez `React.lazy`. Adresy są parametrami zapytania: `/zadania?dzial=prawo&zadanie=wos-2026-06-d-pr-f23-8`.
- **O egzaminie** — struktura arkusza według informatora CKE, punktacja zadań (w tym wypowiedź pisemna za 5 i 7 pkt), plan wypowiedzi, terminy matury 2027, źródła, eksport postępu do JSON i czyszczenie danych.
- **Dostępność i UX** — kontrast tekstu zgodny z WCAG AA (4,5:1 / 3:1), cele dotykowe ≥44 px na telefonie i ≥24 px na desktopie, link „Przejdź do treści” (pierwszy Tab), wyraźny pierścień fokusu także na ciemnych powierzchniach, breadcrumbs na telefonie, `prefers-reduced-motion` respektowane globalnie.
- **Warstwa ruchu** — wejście stron i kierunkowe przejścia między działami i lekcjami (także przyciskami „Poprzednia”/„Następna”: do przodu wsuwa się z prawej, do tyłu z lewej), kaskadowe pojawianie się kart i list, rysujące się pierścienie postępu i paski, unoszące się orbity w hero, animacja 3D karty fiszki z odkrywaniem definicji, wylot karty w stronę oceny („Umiem” w prawo, „Do powtórki” w lewo) z unoszącym się znacznikiem, podświetlenie bloków lekcji przy przewijaniu (scroll-driven, progresywne), mikrointerakcje hover. Wszystko wyłączane przez `prefers-reduced-motion`.

## Stos i struktura

Vite 8, React 19, TypeScript 5.9, React Router 7, lucide-react, lokalne fonty Fraunces i Plus Jakarta Sans (`@fontsource-variable`). Atlas: `d3-geo` + `topojson-client` + `world-atlas` (mapy państw), granice powiatów z PRG (uproszczone). Zadania: własny konwerter HTML → dane JSON (HTML zadań CKE, MathML zamiast KaTeX-a, obrazki WebP w `public/`). Testy: Vitest. Weryfikacja E2E: Playwright (Chromium).

```
src/
  data/
    types.ts            typy lekcji i fiszek
    sections-meta.ts    metadane 15 działów (kolory, ikony, opisy)
    sections/           treści lekcji i fiszek działów (s01–s15, działy VI–XV mają fiszki w tym samym pliku)
    cards-01-05.ts      fiszki działów I–V
    index.ts            indeks: sekcje, lekcje, fiszki, pomocnicze funkcje
    curriculum.test.ts  testy spójności danych i logiki postępu
    atlas.ts            dane Atlasu: listy członkowskie, nazwy państw PL, ludzie, instytucje, źródła
    atlas.test.ts       testy Atlasu: liczby państw (27/32/57/193/15), zgodność kodów TERYT, klasy GUS
    atlas-pl-names.json polskie nazwy państw (wygenerowane z world-countries + korekty)
    religion-powiaty.json  dane wyznaniowe 380 powiatów (GUS NSP 2021, TABL.1 i TABL.6)
    zadania.ts          typy i ładowanie bazy zadań (meta + 14 plików działów), postęp w localStorage
    zadania.test.ts     testy bazy zadań (metadane, typy, pomocnicze, postęp)
    zadania/            meta.json + 14 plików JSON działów z zadaniami i rozwiązaniami (~5,9 MB, ładowane przez ?url)
  assets/atlas/
    people/             8 zdjęć polityków (Wikimedia Commons; autorzy i licencje w atlas.ts i pod zdjęciami)
    powiaty-polska.json uproszczone granice 380 powiatów (TERYT + nazwa, ~209 kB)
  lib/progress.ts       model postępu, localStorage, seria dni, losowanie
  context/ProgressContext.tsx
  components/           AppShell, LessonContent (parser treści), ui, AtlasMap (mapy d3-geo, widoki map)
  pages/                DashboardPage, SectionsPage, SectionPage, LessonPage, FlashcardsPage, ExamPage, AtlasPage, ZadaniaPage
  styles.css            kompletny arkusz stylów (tokeny, layout, komponenty, RWD ≤1380/1220/1100/960/790/700/520 px)
public/zadania-img/     395 obrazków WebP z zadań CKE (8,7 MB; zoptymalizowane do 960 px)
research/               źródła (Dz.U., CKE, Konstytucja) i brief treściowy
scripts/                verify*.mjs (w tym verify-atlas.mjs i verify-zadania.mjs), check-official.mjs, pages-postbuild.mjs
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
- `postbuild` (`scripts/pages-postbuild.mjs`) przygotowuje `dist/` pod hosting statyczny: dla 148 tras (5 stron: działy, fiszki, atlas, zadania, egzamin; 15 działów; 128 lekcji) tworzy katalogi z kopią `index.html`, dzięki czemu bezpośrednie linki (np. `/agora-wos/atlas`, `/agora-wos/zadania` czy `/agora-wos/lekcja/III-3`) i odświeżenie strony dostają kod 200; dodatkowo kopiuje `index.html` do `404.html` (nieznane adresy wracają na pulpit) i dodaje `.nojekyll`.
- `base` w `vite.config.ts` (`/agora-wos/`) i `basename` routera w `src/App.tsx` (z `import.meta.env.BASE_URL`) muszą odpowiadać nazwie repozytorium. Po zmianie nazwy repozytorium zmień `base` (albo ustaw `VITE_BASE`) i wypchnij zmiany.

## Weryfikacja

```bash
npm run check
npm run build
npm run preview            # w osobnym terminalu
npm run verify             # 45 sprawdzeń UI: pulpit, działy, lekcja, fiszki, egzamin, mobile
npm run verify:extra       # 46 sprawdzeń: wszystkie 128 lekcji, listy, sesja fiszek, eksport/reset
npm run verify:motion      # 35 sprawdzeń animacji: wejścia, flip 3D, wylot karty, feedback, scroll reveal, przejścia lekcji/działów, reduced motion
npm run verify:ux          # 43 sprawdzenia UX: kontrast WCAG AA (desktop + mobile, także /atlas i /zadania), miara tekstu, stan aktywny lekcji, pytanie kontrolne, skip link, harmonogram powtórek, cele dotykowe 44 px, układ mobilny, overflow 320–1440 px
npm run verify:atlas       # 81 sprawdzeń Atlasu: 8 map, klasy GUS, mniejszości, języki pomocnicze (33 gminy w 13 powiatach), listy państw (UE/NATO/OBWE/ONZ/RB ONZ), instytucje, 8 zdjęć, wersja mobilna
npm run verify:zadania     # 64 sprawdzenia bazy zadań: przegląd 14 kart, dział (hero, pierścień, filtry, wyszukiwarka, siatka 30 kart, Pokaż więcej), zadanie (rozwiązanie, MathML, tabela, obrazek, brak zapisu odpowiedzi, postęp „zrobione”), mobile 390/320
node scripts/check-official.mjs   # porównanie 128 pól `official` z tekstem Dz.U. 2024 poz. 1019
```

Wszystkie skrypty `verify*` domyślnie łączą się z `http://localhost:4173`; dla builda z prefiksem `/agora-wos/` ustaw `BASE_URL=http://localhost:4173/agora-wos` (albo zbuduj z `VITE_BASE=/`). Skrypty zapisują zrzuty i raporty JSON w `screenshots/`.

Wynik ostatniego przebiegu (30 grudnia 2026): `check` — 35/35 testów (13 curriculum + 15 Atlas + 7 Zadania), `build` — OK (148 tras), `verify` — 45/45, `verify:extra` — 46/46 (128 lekcji bez błędów renderowania, 0 błędów konsoli), `verify:motion` — 35/35, `verify:ux` — 43/43, `verify:atlas` — 81/81, `verify:zadania` — 64/64, `check-official` — 128/128 zgodnych. Przegląd UX z omówieniem dowodów, hipotez i ograniczeń: `docs/research/2026-12-29-ux-nauka/report.md`.

## Źródła treści

- **Dz.U. 2024 poz. 1019** — Rozporządzenie Ministra Edukacji z 28 czerwca 2024 r. zmieniające rozporządzenie w sprawie podstawy programowej, załącznik nr 1 (WOS, zakres rozszerzony). <https://dziennikustaw.gov.pl/D2024000101901.pdf>
- **CKE — Informator o egzaminie maturalnym z WOS** (Formuła 2023, liceum od 2025/2026, technikum od 2026/2027). <https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2023/Informatory/2024/Informator_EMod2025_Wos.pdf>
- **Konstytucja Rzeczypospolitej Polskiej z 2 kwietnia 1997 r.** oraz teksty ustaw przywoływane w lekcjach.

### Atlas — dane i zdjęcia

- **GUS, Narodowy Spis Powszechny Ludności i Mieszkań 2021** — plik „Przynależność wyznaniowa – dane NSP 2021 dla kraju i jednostek podziału terytorialnego” (TABL.1 i TABL.6; dane ostateczne, stan na 31 marca 2021 r.) oraz publikacja **„Wyznania religijne w Polsce 2022–2024”** (GUS, Warszawa 2025; mapa 4.4 — klasy odsetka katolików). <https://stat.gov.pl/spisy-powszechne/nsp-2021/nsp-2021-wyniki-ostateczne/tablice-z-ostatecznymi-danymi-w-zakresie-przynaleznosci-narodowo-etnicznej-jezyka-uzywanego-w-domu-oraz-przynaleznosci-do-wyznania-religijnego,10,1.html>
- **Granice powiatów**: Geoportal.gov.pl / Państwowy Rejestr Granic (dane z sierpnia 2025 r., uproszczenie Visvalingam 5%; zbiór `waszkiewiczja/GeoJSON-Polska-Wojewodztwa-Powiaty-Gminy`, domena publiczna), dodatkowo uproszczone do 6% na potrzeby atlasu.
- **Granice państw**: Natural Earth / `world-atlas` (`countries-50m.json`); polskie nazwy państw na podstawie `world-countries` z korektami.
- **Języki pomocnicze**: MSWiA — Urzędowy Rejestr Gmin, w których jest używany język pomocniczy (arkusz gov.pl, stan na 16 kwietnia 2021 r.; bez zmian na 22 maja 2025 r. wg tabeli CKE), ustawa z 6 stycznia 2005 r. o mniejszościach narodowych i etnicznych oraz o języku regionalnym.
- **Członkostwo i instytucje** (stan: grudzień 2026 r.): Komisja Europejska, NATO, OBWE (przewodnictwo Szwajcarii w 2026 r., Norwegii w 2027 r.), ONZ (skład Rady Bezpieczeństwa w 2026 r. i wybory czerwca 2026 r. na kadencję 2027–2028), Sejm RP, Senat RP, Kancelaria Prezesa Rady Ministrów, Kancelaria Prezydenta RP.
- **Zdjęcia**: Wikimedia Commons — autor i licencja pod każdym zdjęciem (domena publiczna, CC BY 4.0, CC BY 3.0 PL, CC BY-SA 2.0, licencja Parlamentu Europejskiego). Pliki w `src/assets/atlas/people/` wraz z odnośnikami do stron plików w `src/data/atlas.ts`.

### Zadania — źródła i uwagi

- **Treści zadań**: arkusze maturalne CKE z wiedzy o społeczeństwie (poziom rozszerzony, Formuła 2023 i 2015, lata 2014–2026) — <https://cke.gov.pl>. Zadania (wraz z materiałami źródłowymi, tabelami i obrazkami) pobrano ze strony <https://conamature.pl/wos/dzialy> (stan: grudzień 2026 r.; 1 493 zadania w 14 działach).
- **Układ działów, listy zadań i rozwiązania krok po kroku** („Odpowiedź”, „Za co są punkty”, „Najczęstszy błąd”) pochodzą z serwisu conamature.pl; każde zadanie ma w stopce link do strony źródłowej. Zakładka nie zapisuje własnych odpowiedzi w `localStorage` — trzyma tylko znaczniki „zrobione” (`agora-wos-zadania-v1`) i pokazuje rozwiązanie z serwisu źródłowego.
- **Obrazki** (395 plików WebP, 8,7 MB) to zoptymalizowane do 960 px kopie ilustracji z zadań, zapisane w `public/zadania-img/`; wzory matematyczne z rozwiązania przekonwertowano z KaTeX-a na MathML.

Stan faktyczny i prawny treści: **30 grudnia 2026 r.** (m.in. Prezydent RP Karol Nawrocki, premier Donald Tusk, marszałek Sejmu Włodzimierz Czarzasty, marszałek Senatu Małgorzata Kidawa-Błońska; terminy matury 2027 z komunikatu dyrektora CKE z 20 sierpnia 2026 r.; matura z WOS-u 12 maja 2027, 180 minut, 50 punktów). Dane Atlasu (członkostwo, instytucje): grudzień 2026 r. Przed egzaminem sprawdź najnowsze komunikaty CKE.

## Dane i postęp

- Postęp trzymany jest w `localStorage` pod kluczem `agora-wos-progress-v1`: `completedLessons`, `cardStatus` (`known` / `review`), `schedule` (termin powtórki każdej ocenionej fiszki: `due`, `interval`, `reps` — po `known` odstępy 3/7/14/30/60 dni, po `review` karta jest od razu w kolejce powtórki, `due` = dziś), `lastLessonId`, `activity` (dziennik lekcji i fiszek), `sessions`.
- `loadProgress` odporne jest na uszkodzony JSON i nieznane wartości (w tym błędne wpisy `schedule`); starsze zapisy bez `schedule` ładują się bez błędu. Postęp można wyeksportować i wyczyścić na stronie „O egzaminie”.
- Fiszki: 255 pojęć; każda lekcja ma co najmniej jedną fiszkę (test w `curriculum.test.ts`).