# Agora — stan bieżący (29.12.2026, ukończone)

## Cel
Aplikacja webowa do nauki do matury rozszerzonej z WOS-u: 15 działów i 128 lekcji w kolejności wymagań szczegółowych z Dz.U. 2024 poz. 1019 (załącznik nr 1), widok lekcji jak w podręczniku, fiszki z pojęć, postęp w localStorage, strona informacyjna o egzaminie.

## Zrobione i zweryfikowane
- Cały materiał: 128 lekcji (15 działów, liczby: 4/4/12/4/7/7/10/10/8/5/23/6/11/6/11) i 255 fiszek; każda lekcja ma min. 1 fiszkę, wszystkie `official` zgodne dosłownie z CKE (128/128 przez `scripts/check-official.mjs`).
- Strony: Pulpit, Działy, Dział, Lekcja, Fiszki (hub / nauka / przeglądanie / powtórka), O egzaminie; routing w `src/App.tsx`.
- Style: `src/styles.css` (tokeny, RWD, poprawki specyficzności dla `.deck-card.deck-card--all` i `.study-back--dark`).
- Testy: `npm run check` → 13/13 (Vitest); `npm run build` → OK; `npm run verify` → 45/45; `npm run verify:extra` → 46/46 (wszystkie 128 lekcji wyrenderowane bez artefaktów markdown i bez błędów konsoli; pełna sesja fiszek z klawiaturą, podsumowanie, powtórka, wymieszanie, eksport i reset postępu); `npm run verify:ux` → 39/39.
- README.md z opisem, uruchomieniem, weryfikacją i źródłami; zrzuty i raporty w `screenshots/`.
- `package.json`: skrypty `verify`, `verify:extra`; `scripts/verify*.mjs` domyślnie łączą się z `http://localhost:4173` (`vite preview` słucha na `localhost`, nie `127.0.0.1`).

## Stan faktyczny (29.12.2026)
Prezydent Karol Nawrocki; premier Donald Tusk; marszałek Sejmu Włodzimierz Czarzasty (od 18.11.2025), marszałek Senatu Małgorzata Kidawa-Błońska; język regionalny: tylko kaszubski; matura 2027: 12 maja 2027, 180 min, 50 pkt (wypowiedź 5/7 pkt); ETS2 od 2028 r., cel redukcji emisji UE 90% do 2040 r. (uzgodniony 2026).

## Ograniczenia
- Nie uruchamiać `npm run dev` poza własnymi testami; do weryfikacji build + preview.
- Brak backendu — postęp tylko w `localStorage` (`agora-wos-progress-v1`).
- Aktualność nazwisk i danych politycznych starzeje się; przy kolejnej sesji sprawdź, czy marszałkowie/liderzy klubów się nie zmienili (m.in. lekcje XI-11, XIII-5).
## Animacje (dodane 29.12.2026)
- Warstwa ruchu w `src/styles.css` (sekcja „motion” przed blokiem `prefers-reduced-motion`): keyframes `fade-up`, `rise-in`, `page-enter`, `ring-draw`, `bar-grow`, `bar-shine`, `card-enter`, `card-exit-known/review/skip`, `back-line`, `feedback-float`, `badge-pop`, `orbit-drift`, `orbit-breathe`, `reveal-up` (scroll-driven `animation-timeline: view()`, progresywnie) i in.
- Fiszki: karta wjeżdża (`card-enter`), flip 3D z dogrywającym się tyłem (termin → definicja), ocena uruchamia wylot karty („Umiem” w prawo / „Do powtórki” w lewo / pomiń w górę) z pływającą plakietką, nowa karta wjeżdża. Logika w `FlashcardsPage.tsx`: stan `exiting`, `EXIT_DURATION = 360`, pomijane przy `prefers-reduced-motion`.
- Dashboard/działy/dział/lekcja/egzamin/fiszki-hub: kaskadowe wejścia (`--i`), rysujące się pierścienie (`--ring-circ` w `ProgressRing`), rosnące paski z połyskiem, dryfujące orbity, znak wodny, hover-mikrointerakcje; przejścia tras przez `.route-stage` (klucz `location.pathname` w `AppShell`).
- Weryfikacja: `npm run verify:motion` (`scripts/verify-motion.mjs`, 35 sprawdzeń: animacje wejścia, 3D flip, wylot + feedback, scroll reveal, przejście trasy, kierunkowe przejścia lekcji/działów, odstęp pagera, reduced motion). Pełny zestaw: check 13/13, verify 45/45, verify:extra 46/46, verify:motion 35/35, verify:ux 39/39, build OK.
- Przejścia lekcji/działów (29.12.2026): `LessonPage` nadaje `.lesson-layout--enter/forward/back` (kierunek z porównania `lesson.order` zapamiętanego w `directionRef`/ref), `AppShell` nadaje `.route-stage--forward/back` dla `/dzial/:id` na podstawie indeksu działu; `overflow-x: clip` na `.shell-main` i `.lesson-shell` chroni przed poziomym scrollbarem. `.lesson-pager` ma `margin-top: 16px` (wcześniej 0 — karty „Poprzednia/Następna” stykały się z artykułem).
- Decyzja: brak przełącznika „wymuś animacje” — aplikacja zawsze respektuje systemowe `prefers-reduced-motion` (próba z lokalnym przełącznikiem została wycofana 29.12.2026).
- Uwaga: port 4173 może być zajęty przez dev server użytkownika; do własnych testów używać `npx vite preview --port 4180 --strictPort` i `BASE_URL=http://localhost:4180`.

## UX i skuteczna nauka (29.12.2026)
Pełny przegląd z dowodami, hipotezami i ograniczeniami: `docs/research/2026-12-29-ux-nauka/report.md`.

- **Aktywna lekcja**: `.rail-lesson.is-current` ma tło `var(--soft)` (bez cienia i obramowania), wypełnioną plakietkę numeru z pierścieniem `color-mix`, etykietę `.rail-lesson-now` „Teraz” i `aria-current="page"`; ten sam stan ma `.mobile-lesson-index a.is-current` (wypełniona plakietka numeru). Wcześniej była to biała karta z cieniem.
- **Czytelność**: `--measure: 34rem` (544 px) dla `.lesson-prose > p/ul/ol`, leadu, `.official-box p` i `.callout p`; kolumna `.lesson-layout` 720 px (było 850 px). Miara: 60–73 znaki w linii (było 80–103).
- **Kontrast (WCAG AA)**: tokeny `--muted: #63615a`, `--terracotta: #a3452c`; akcenty działów w `sections-meta.ts`: II `#855A10`, V `#8C4D35`, VI `#356B4A`, IX `#9A4736`. Audyt: 0 błędów na 11 stronach desktop i 9 mobile (przed: błędy na każdej stronie).
- **Cele dotykowe**: od ≤790 px `.btn`, `.flash-tabs button`, `.text-button`, `.study-back`, `.status-filter button`, `.mark-btn`, `.exam-section-chip`, breadcrumbs i `.lesson-crumbs a`, `.today-exam > a`, `.brand--mobile`, `.lesson-brand` mają ≥44 px; wiersze `.mobile-lesson-index a` 44 px; `.text-link` ma `::after` z powiększonym obszarem klikalnym (44 px). Desktop: `.rail-back`, `.text-link`, `.text-button`, `.study-back`, `.breadcrumbs a`, `.rail-note a` ≥24 px.
- **Nawigacja mobilna lekcji**: `.lesson-crumbs` („Działy / Dział {id} · {shortTitle}”) nad `.mobile-lesson-index`, widoczne tylko ≤790 px.
- **Skip link i fokus**: `.skip-link` („Przejdź do treści”) w `AppShell` i `LessonPage`, cel `#main-content` z `tabIndex={-1}` na `<main>`; `:focus-visible` = 2,5 px solid `var(--terracotta)`, na ciemnych powierzchniach (`.sidebar`, `.mobile-nav`, `.hero-card`, `.summary-card`, `.check-card`, `.flash-hero`, `.deck-card--all`, `.exam-hero`, `.side-panel--dark`) kolor #f3c98b.
- **Pytanie kontrolne**: `LessonPage` ma stan `checkDraft` (reset przy zmianie lekcji); przed odkryciem: `.check-attempt-label`, `textarea.check-attempt-input` (opcjonalne) i przycisk „Pokaż przykładową odpowiedź”; po odkryciu `.check-draft` („Twoja odpowiedź”) obok przykładowej odpowiedzi; „Ukryj odpowiedź” wraca do notatki. Selektor `.check-card button` (pierwszy) nadal otwiera odpowiedź.
- **Rozłożone powtórki**: `src/lib/progress.ts` — `CardReview { due, interval, reps }`, `REVIEW_INTERVALS = [3, 7, 14, 30, 60]`, `scheduleCardReview(previous, result, today)` (po `review`: `due` = dziś, `interval` 1, `reps` 0 — karta od razu w kolejce; po `known`: 3/7/14/30/60 dni), `isCardDue(status, review, todayKey)`, `nextKnownInterval(previous)`; `ProgressState.schedule` (sanitizowane w `loadProgress`, `{} ` w `emptyProgress`); `ProgressContext` — `dueCardIds: Set<string>` (review zawsze due, known gdy `due <= dziś`), `recordCard` zapisuje `schedule`.
- **Fiszki — UI**: `powtorka=1` filtruje po `dueCardIds` (karty do powtórki + przeterminowane „umiem”); hub: „Powtórka na dziś (N)”, `.flash-tabs-info`, przyciski `Powtórka (N)` w taliach (liczone z `dueCardIds`); statystyki `.flash-hero-numbers` nadal wg statusów (`known`/`review`/`new`); przyciski ocen: „czeka na powtórkę” / „powtórka za {N} dni” (`nextKnownInterval`); `.summary-schedule-note` w podsumowaniu; zaktualizowany poradnik `.flash-tip`; w `browse` ponowne kliknięcie aktywnego statusu nie wywołuje `recordCard`. Pulpit: `.today-item` fiszek używa `dueCards` z `dueCardIds` i linkuje do `/fiszki?tryb=nauka&powtorka=1`.
- **Fiszki — telefon**: ≤790 px ukryte `.rating-btn kbd`, `.hint-key`, `.hint-desktop`, `.flash-shortcuts > span:first-child`; widoczny `.hint-touch` („Kliknij, aby odwrócić”); `.study-deck` w jednej linii (elipsa, `.study-deck-sub` ukryty); `.study-progress` margin 14 px; `.flash-shortcuts` width auto (≤520). Stopka kontrolek i przyciski ocen mieszczą się nad `.mobile-nav` przy 390×844 (772 px < 778 px; drugi przycisk oceny też).
- **Testy UX**: `scripts/verify-ux.mjs` (39 sprawdzeń; `npm run verify:ux`), 3 nowe testy w `curriculum.test.ts` (harmonogram, `isCardDue`, `loadProgress`).
