# Agora — przegląd UX pod kątem skutecznej nauki do matury

Data: 29 grudnia 2026 · Zakres: cała aplikacja (pulpit, działy, lekcja, fiszki, egzamin), desktop i telefon
Metoda: przegląd literatury i wytycznych + audyt kodu i automatyczny audyt Playwright (kontrast, długość linii, cele dotykowe, nawigacja, reduced motion) + testy E2E po zmianach.

Dokument oddziela **dowody z badań i standardów** (sekcja 2) od **hipotez własnych** (sekcja 3). Liczby „przed” pochodzą z audytu z 29.12.2026 wykonanego na buildzie produkcyjnym (`scripts/probe-a11y.mjs`, później zastąpiony stałym testem `scripts/verify-ux.mjs`).

## 1. Streszczenie

Aplikacja miała solidny szkielet dydaktyczny (kolejność działów wg Dz.U., lekcja = wymaganie, fiszki, pytanie kontrolne, postęp w localStorage), ale w kilku miejscach traciła na skuteczności nauki i dostępności:

- **Aktywna lekcja w lewym railu** wyglądała jak biała karta z cieniem na beżowym tle — czytana jak tanie obramowanie. Zastąpiono ją stanem opartym na kolorze działu (delikatne tło, wypełniona plakietka numeru z pierścieniem, etykieta „Teraz”, pogrubiony tytuł, `aria-current="page"`); ten sam język wizualny ma rozwijany spis lekcji na telefonie.
- **Czytelność**: akapity lekcji miały 80–103 znaki w linii (WCAG 1.4.8 mówi o ≤80, Baymard o 50–75). Wprowadzono stałą miarę `--measure` (544 px → 60–73 znaki) i zwężono kolumnę artykułu z 850 do 720 px.
- **Kontrast**: na każdej z 11 audytowanych stron były teksty poniżej 4,5:1 (np. `--muted` 4,04:1 na papierze, akcenty działów II i IX 3,36–3,99:1 na `soft`, nagłówki `eyebrow` 3,66–4,35:1). Po korekcie tokenów: **0 błędów** na desktopie i telefonie.
- **Cele dotykowe**: na telefonie klikało się w elementy o wysokości 18–33 px („Wróć do talii” 18 px, „Pomiń kartę” 20 px, wiersze spisu lekcji 31 px). Po zmianach wszystkie interaktywne elementy mają ≥44 px (poza linkami w zdaniu, które mają powiększony obszar klikalny `::after`).
- **Orientacja na telefonie**: w widoku lekcji ukrywano link do działu; dodano breadcrumb „Działy / Dział III · Wspólnoty” nad spisem lekcji.
- **Fiszki**: „Umiem” było stanem trwałym — karta nigdy nie wracała. Dodano prosty harmonogram powtórek („umiem” wraca po 3 → 7 → 14 → 30 → 60 dniach; „do powtórki” od razu czeka w kolejce), kolejkę „Powtórka na dziś” na pulpicie i w hubie oraz informację o terminie przy przyciskach oceny.
- **Pytanie kontrolne** zachęca teraz do aktywnego przypomnienia: opcjonalna notatka własnymi słowami przed odkryciem przykładowej odpowiedzi; po odkryciu widać obie odpowiedzi obok siebie.
- **Nawigacja klawiaturowa i widoczność fokusu**: dodano link „Przejdź do treści” (pierwszy Tab), wyraźniejszy pierścień fokusu (także na ciemnych powierzchniach), ukryto podpowiedzi klawiaturowe na telefonie („Spacja”, „1/2”, „→ pomiń kartę”), gdzie były bezużyteczne i wypychały przyciski pod dolną nawigację.
- **Layout mobilny fiszek**: przyciski ocen mieszczą się teraz nad dolną nawigacją bez przewijania (przed: stopka kontrolek 828 px > nawigacja 778 px).

Wszystkie dotychczasowe funkcje, skróty klawiszowe i respektowanie `prefers-reduced-motion` zostały zachowane (testy: 13/13 jednostkowych, verify 45/45, verify:extra 46/46, verify:motion 35/35, verify:ux 39/39).

## 2. Co mówią dowody

Siła dowodów jest różna: badania eksperymentalne i metaanalizy dotyczące uczenia się są mocniejsze niż wytyczne UX (te są konsensusem praktyków i standardem dostępności, nie dowodem eksperymentalnym). Poniżej jawnie oznaczono charakter każdego źródła.

| # | Teza | Źródło (charakter) | Znaczenie dla Agory |
|---|------|--------------------|---------------------|
| D1 | Próbne wydobywanie wiedzy z pamięci (testowanie, nie samo czytanie) poprawia długotrwałe utrzymanie materiału bardziej niż wielokrotne czytanie, choć czytanie zwiększa pewność siebie | Roediger i Karpicke 2006, *Psychological Science* (eksperyment) | Pytanie kontrolne i fiszki powinny wymagać próby przypomnienia **przed** pokazaniem odpowiedzi; pewność „czuję, że umiem” nie jest dowodem |
| D2 | Praktyka przypominania daje większe efekty niż elaboracyjne uczenie się (mapy pojęć), także dla pytań rozumiejących i wnioskujących | Karpicke i Blunt 2011, *Science* (eksperyment) | Warto stawiać na odtwarzanie definicji i odpowiedzi własnymi słowami, nie tylko na ponowne czytanie |
| D3 | Metaanaliza efektu testowania potwierdza korzyść praktyki testowej | Adesope, Trevisan i Sundararajan 2017, *Review of Educational Research* (metaanaliza) | Uzasadnia inwestycję w fiszki i pytania kontrolne jako trzon, nie dodatek |
| D4 | W rankingu 10 technik uczenia: praktyka testowa i rozłożone powtórki mają **wysoką** użyteczność; interleaving, self-explanation i elaborative interrogation — umiarkowaną; podsumowania, podkreślanie i ponowne czytanie — niską | Dunlosky i in. 2013, *Psychological Science in the Public Interest* (przegląd) | Priorytet: pytania i fiszki z powtórkami; czytanie lekcji ma je poprzedzać i uzupełniać, nie zastępować |
| D5 | Rozłożenie powtórek w czasie poprawia pamięć; optymalny odstęp rośnie wraz z docelowym okresem utrzymania | Cepeda i in. 2006, *Psychological Bulletin* (metaanaliza 317 eksperymentów) | „Umiem” nie powinno być stanem na zawsze — karty powinny wracać po rosnących odstępach (do matury 2027: dni → tygodnie → miesiące) |
| D6 | Interleaving (przeplatanie) daje umiarkowany efekt ogólny (g = 0,42), ale słabszy dla zadań matematycznych (g = 0,34) i **odwrotny** dla par słowo–definicja (g = −0,39); działa lepiej, gdy materiał jest podobny | Brunmair i Richter 2019, *Psychological Bulletin* (metaanaliza) | „Wymieszaj” zostaje opcją dla użytkownika, a nie domyślnym trybem tali; talie lekcji/działu pozostają blokowe |
| D7 | Nieudane próby przypomnienia przed nauką (pretesting) poprawiają późniejszy wynik | Richland, Kornell i Kao 2009, *JEP: Applied* (5 eksperymentów) | Warto zachęcić do próby odpowiedzi, nawet jeśli użytkownik „nic nie pamięta” |
| D8 | Uczący się często błędnie oceniają, co działa: spacing poprawiał wyniki, a uczestnicy uważali massing za skuteczniejszy | Kornell i Bjork 2008, *Psychological Science* (eksperyment) | Interfejs powinien **pokazywać** mechanizm powtórek (terminy, „wróci za X dni”), zamiast zostawiać go w domyśle |
| D9 | Zasady multimedialne: segmentacja, sygnalizacja, spójność, unikanie redundancji | Mayer 2002; Mayer 2017, *J. Computer Assisted Learning* (przegląd badań) | Lekcje już są dzielone na sekcje (H2/H3) i callouty; dodano ograniczenie miary tekstu i czytelny stan aktywny, by nie przeciążać uwagi |
| D10 | Standard dostępności: kontrast ≥4,5:1 (tekst zwykły), ≥3:1 (duży, ≥18 pt lub 14 pt bold) | WCAG 2.2, 1.4.3 (standard W3C) | Wymusiło korektę `--muted`, `--terracotta` i akcentów II, V, VI, IX |
| D11 | Cele wskaźnika ≥24×24 CSS px lub odpowiedni odstęp | WCAG 2.2, 2.5.8 (standard W3C) | Minimalny próg; na telefonie przyjęto ostrzejszy próg 44 px (praktyka Apple/Material, nie wymóg WCAG AA) |
| D12 | Linia tekstu ≤80 znaków (AAA) i odstęp 1,5 | WCAG 2.2, 1.4.8 (standard, poziom AAA) | Punkt odniesienia; wraz z Baymard (D13) uzasadnia miarę 60–73 znaków |
| D13 | Optymalna długość linii tekstu to 50–75 znaków; zbyt długie linie utrudniają czytanie | Baymard Institute (badania UX, 2022) | Bezpośrednia przyczyna zmiany miary akapitów i kolumny artykułu |
| D14 | Pasek/wskaźnik postępu zwiększa satysfakcję i skłonność do czekania (ok. 3× dłużej) | NN/g, *Progress Indicators Make a Slow System Less Insufferable* (przegląd badań UX) | Uzasadnia widoczne pierścienie postępu, procent w talii i licznik „Karta X z Y” |
| D15 | Breadcrumbs wspierają orientację, odzwierciedlając hierarchię strony | NN/g, *Breadcrumbs: 11 Design Guidelines for Desktop and Mobile* | Dodać ścieżkę na telefonie w widoku lekcji (na desktopie rolę tę pełni topbar i rail) |
| D16 | 0,1 s / 1 s / 10 s to progi odczuwanej szybkości reakcji | NN/g, *Response Times: The 3 Important Limits* | Natychmiastowe przejścia (bez blokowania), animacje ≤560 ms, reduced motion skraca do ~0 |
| D17 | Animacje wywołane interakcją muszą dać się wyłączyć; technika: `prefers-reduced-motion` | WCAG 2.2, 2.3.3 (standard W3C) | Utrzymano pełne respektowanie systemowej preferencji (bez przełącznika w aplikacji — decyzja z 29.12) |
| D18 | Widoczny wskaźnik fokusu dla klawiatury jest konieczny | WCAG 2.2, 2.4.7 (standard W3C) | Wzmocniono kontrast pierścienia fokusu i dodano wariant jasny na ciemnych powierzchniach |
| D19 | Treść dla osób z trudnościami poznawczymi: jasny cel strony, krótkie bloki tekstu, znajoma hierarchia, przewidywalny układ | W3C COGA, *Making Content Usable* (wytyczne) | Przemawia za breadcrumbami, wyraźnym „gdzie jestem”, krótkimi akapitami i spokojnym stanem aktywnym |
| D20 | Nowoczesne harmonogramy powtórek (FSRS) modelują dynamikę pamięci i są stosowane w Anki | Ye, Su, Cao i Nie 2023, *IEEE TKDE*; dokumentacja Anki | Kontekst dla decyzji: wdrożono prostą drabinę odstępów, nie pełny FSRS (ograniczenie — sekcja 6) |

## 3. Hipotezy własne (nie są dowodami)

Poniższe twierdzenia to decyzje projektowe oparte na powyższych dowodach, ale **nie zostały zweryfikowane eksperymentalnie w tej aplikacji**. Wymagają testu z użytkownikami (np. 5–8 maturzystów, zadania + pomiar czasu i błędów).

- **H1. Stan aktywny oparty na kolorze działu jest czytelniejszy i bardziej profesjonalny niż biała karta z cieniem.** To bezpośrednia odpowiedź na opinię użytkownika; nie mamy pomiaru, czy etykieta „Teraz” i wypełniona plakietka poprawiają odnajdywanie bieżącej lekcji w porównaniu z poprzednim stanem. Kryterium weryfikacji: czas znalezienia bieżącej lekcji w railu, ocena estetyki w skali.
- **H2. Notatka przed odkryciem odpowiedzi zwiększa odsetek użytkowników, którzy rzeczywiście próbują przypomnieć sobie odpowiedź.** Dowody (D1, D7) dotyczą efektu uczenia, nie wpływu konkretnego UI z polem tekstowym. Pole jest opcjonalne, żeby nie blokowało tych, którzy chcą tylko sprawdzić odpowiedź.
- **H3. Drabina 3/7/14/30/60 dni jest wystarczająco dobra na rok przygotowań do matury.** Nie jest to kalibracja na danych użytkowników; przy 128 lekcjach i 255 fiszkach „Powtórka na dziś” może z czasem urosnąć — wtedy właściwym krokiem będzie FSRS lub ręczna korekta odstępów.
- **H4. Ukrycie podpowiedzi klawiaturowych na telefonie zmniejsza szum i poprawia użyteczność.** Uzasadnione heurystyką (na ekranie dotykowym nie ma klawiszy `Spacja`, `1`, `2`, `→`), bez pomiaru.
- **H5. Breadcrumb na telefonie poprawia orientację.** Zgodne z D15, ale w tej aplikacji może być rzadko używany, bo użytkownik zwykle wraca przyciskiem „Wróć” przeglądarki. Kryterium: test „gdzie jesteś i jak wrócisz do listy lekcji działu bez przycisku wstecz”.
- **H6. Zwężenie kolumny artykułu do 720 px nie psuje wrażenia „karty” i nie zwiększa nadmiernie przewijania.** Kompromis między miarą tekstu a liczbą ekranów; miara 544 px jest zgodna z D12–D13, ale nie badaliśmy preferencji użytkowników.
- **H7. Prosty harmonogram powtórek jest lepszy niż brak harmonogramu, nawet jeśli nie jest optymalny.** Wynika z D5 i D8; alternatywą było pozostawienie „Umiem” jako stanu trwałego.
- **H8. Link „Przejdź do treści” i jaśniejszy fokus poprawiają obsługę klawiaturową.** Zgodne z D18 i WCAG 2.4.1 (Bypass Blocks), ale faktyczne użycie przez użytkowników klawiatury nie było mierzone.

## 4. Ocena aplikacji przed zmianami

### 4.1. Droga przez działy i lekcje

- **Mocne strony**: kolejność działów i lekcji dokładnie wg Dz.U.; każda lekcja to jedno wymaganie; na pulpicie jednoznaczne „Teraz: III.3 …” i CTA „Kontynuuj naukę”; na dziale CTA „Kontynuuj dział” ustawia pierwszą nieukończoną lekcję; pager poprzednia/następna przechodzi przez granice działów (XIV.6 → XV.1), więc materiał czyta się jako jedna ścieżka.
- **Słabe strony**: po wejściu w lekcję z pagera na telefonie użytkownik tracił link do działu (topbar ukrywał `.topbar-section`, a breadcrumbów nie było) — jedynym wyjściem był spis lekcji w `<details>` lub przycisk wstecz. Aktywna lekcja w railu (biała karta + cień) była wizualnie „tania” i nie odróżniała się kolorem od pozostałych kart interfejsu.
- **Pomiar**: na desktopie pager lekcji ma 16 px odstępu od artykułu (wcześniej 0 — poprawione 29.12); brak poziomego overflow na 320–1440 px.

### 4.2. Orientacja i postęp

- **Mocne strony**: pierścień postępu na pulpicie (%), postęp działu w railu i na stronie działu, linia postępu czytania pod topbarem, licznik „Lekcja 11 z 128 · Wymaganie III.3”, pasek postępu talii i „Karta 1 z 3”, seria dni i „Dziś: X lekcji, Y fiszek”.
- **Słabe strony**: na telefonie brak ścieżki powrotnej do działu (naprawione); w lekcji pasek postępu pod topbarem nie ma etykiety (jest tylko dekoracyjny — zostawiony, bo pełni rolę sygnalizatora, nie danych); „postęp” fiszek liczył tylko statusy, nie pokazywał, **kiedy** karta wróci.

### 4.3. Fiszki

- **Mocne strony**: aktywna powtórka (najpierw pojęcie, potem definicja), oceny binarne, skróty klawiszowe (Space, 1/2, →), tryb powtórki, mieszanie, przeglądarka z wyszukiwaniem i filtrami, podsumowanie sesji z powtórką nieopanowanych.
- **Słabe strony**:
  - „Umiem” było stanem trwałym — karta nigdy nie wracała, wbrew D5 i D8. „Powtórka” obejmowała tylko karty oznaczone „do powtórki”.
  - Na telefonie stopka kontrolek („Pomiń kartę”, „Wymieszaj”) była pod dolną nawigacją (828 px > 778 px), a podpowiedzi klawiaturowe („Spacja”, „→ pomiń kartę”, `kbd 1/2`) zajmowały miejsce i nie miały zastosowania.
  - Mini-poradnik w hubie wprost opisywał brak powtórek dla „umiem” — teraz opisuje rzeczywisty mechanizm.

### 4.4. Czytelność

- **Pomiar przed**: akapity 16,5 px/1,78 na szerokości 742 px dawały 80–103 znaki w linii (5 pierwszych akapitów: 91, 65, 97, 80, 103); lead 84 znaki; callouty i box podstawy programowej również pełną szerokość. Kontrast: `--muted` #77756a na papierze 4,04:1; `--terracotta` #bf5a3e 3,86:1 na papierze i 4,35:1 na karcie; akcenty II (#A8741F) i IX (#B05845) na tle `soft` odpowiednio 3,36:1 i 3,91:1; VI 4,45:1.
- **Po**: miara 544 px (60–73 znaki), lead 56 znaków, kolumna artykułu 720 px; 0 błędów kontrastu na 11 stronach desktopu i 9 stronach mobilnych (WCAG AA, progi 4,5:1 / 3:1).

### 4.5. Zadania i sprawdzanie się

- **Mocne strony**: pytanie kontrolne po każdej lekcji z przykładową odpowiedzią, „Sprawdź się” w ciemnej karcie, słowniczek pojęć z linkiem do fiszek.
- **Słaba strona**: przycisk „Pokaż przykładową odpowiedź” pozwalał pominąć próbę przypomnienia — użytkownik mógł od razu przeczytać odpowiedź. Zgodnie z D1 i D7 dodano zaproszenie do odpowiedzi własnymi słowami i opcjonalne pole notatki; przykładowa odpowiedź nadal jest jedno kliknięcie dalej.

### 4.6. Nawigacja i dostępność

- **Przed**: na telefonie 11–14 interaktywnych elementów poniżej 44 px na lekcję; brak skip linku; fokus `:focus-visible` to półprzezroczysty terracotta (rgba 0.55) — słabo widoczny na ciemnym zieleni i na kartach; podpowiedzi klawiaturowe na ekranie dotykowym.
- **Po**: wszystkie interaktywne elementy na telefonie ≥44 px (zweryfikowane automatycznie na 7 trasach), desktop ≥24 px; skip link jako pierwszy Tab; fokus 2,5 px w kolorze `--terracotta` (5,05:1 na papierze) z jasnym wariantem #f3c98b na ciemnych powierzchniach; podpowiedzi klawiaturowe ukryte na ≤790 px; `prefers-reduced-motion` nadal wyłącza animacje (verify:motion 35/35).

### 4.7. Desktop i telefon

- **Desktop**: trzecie kolumna (TOC + słowniczek) i rail są użyteczne; po zwężeniu artykułu układ nadal mieści się bez overflow od 1280 px w górę (poniżej 1220 px rail prawy znika zgodnie z istniejącym RWD).
- **Telefon**: naprawiono nakładanie się kontrolek fiszek na dolną nawigację (stopka 772 px < nawigacja 778 px przy 390×844), dodano breadcrumb, powiększono cele dotykowe, skrócono wiersz talii w studiowaniu do jednej linii z elipsą, żeby oba przyciski ocen mieściły się nad nawigacją.

## 5. Wdrożone usprawnienia

| Obszar | Problem | Dowód | Zmiana | Pliki | Weryfikacja |
|--------|---------|-------|--------|-------|-------------|
| Stan aktywnej lekcji | Biała karta z cieniem „jak obramowanie” | H1 (opinia użytkownika) + D19 (czytelna hierarchia) | Tło `var(--soft)`, wypełniona plakietka numeru z pierścieniem, etykieta „Teraz”, pogrubiony tytuł, brak cienia/obramowania; ten sam stan w mobilnym spisie lekcji; `aria-current="page"` | `src/styles.css`, `src/pages/LessonPage.tsx` | verify:ux — „active lesson…”, „mobile lesson index mirrors the rail state” |
| Miara tekstu | 80–103 znaki w linii | D12, D13, D19 | `--measure: 34rem` (544 px) dla akapitów, list, leadu, calloutów i podstawy programowej; kolumna artykułu 720 px | `src/styles.css` | verify:ux — „lesson prose: line measure…”, „callouts share…” |
| Kontrast | 4,04:1, 3,36:1 itd. | D10 | `--muted` #63615a, `--terracotta` #a3452c, akcenty: II #855A10, V #8C4D35, VI #356B4A, IX #9A4736 | `src/styles.css`, `src/data/sections-meta.ts` | verify:ux — 0 błędów na 11 + 9 stronach |
| Cele dotykowe | 18–33 px na telefonie | D11 + praktyka 44 px | `.btn` 44 px na ≤790, `.text-button` 44 px, `.study-back` 44 px, wiersze spisu lekcji 44 px, filtry statusu 44 px, breadcrumbs 44 px, chipy egzaminu 44 px, strzałka „O egzaminie” 44 px; `.text-link` z powiększonym `::after` | `src/styles.css` | verify:ux — „mobile touch targets >= 44px…” na 7 trasach |
| Orientacja na telefonie | Brak drogi do działu z lekcji | D15 | `.lesson-crumbs` („Działy / Dział III · Wspólnoty”) nad spisem lekcji, widoczne ≤790 px | `LessonPage.tsx`, `styles.css` | verify:ux — „mobile lesson: breadcrumbs…” |
| Fiszki — powtórki | „Umiem” nigdy nie wracało | D5, D8, D20 | `schedule` w stanie postępu; `scheduleCardReview` (3/7/14/30/60 dni dla „umiem”; „do powtórki” → dziś, od razu w kolejce, reset serii), `isCardDue`, `nextKnownInterval`; `dueCardIds` w kontekście; „Powtórka na dziś (N)” w hubie, na pulpicie i w taliach; przyciski ocen pokazują termin; notatka w podsumowaniu i zaktualizowany poradnik | `src/lib/progress.ts`, `src/context/ProgressContext.tsx`, `src/pages/FlashcardsPage.tsx`, `src/pages/DashboardPage.tsx` | vitest (3 nowe testy), verify:ux — sekcja B (6 sprawdzeń), verify:extra 46/46 |
| Pytanie kontrolne | Można pominąć próbę przypomnienia | D1, D2, D7 | Zaproszenie do odpowiedzi własnymi słowami + opcjonalne `textarea`; po odkryciu „Twoja odpowiedź” obok „Przykładowej odpowiedzi”; szkic wraca po „Ukryj odpowiedź” | `LessonPage.tsx`, `styles.css` | verify:ux — 6 sprawdzeń (w tym klawiatura) |
| Telefon w fiszkach | Kontrolki pod nawigacją, zbędne `kbd` | H4, D16 | Ukryte `kbd`/„Spacja”/„→ pomiń kartę” na ≤790 px, tekst „Kliknij, aby odwrócić”; wiersz talii w jednej linii; stopka kontrolek nad nawigacją | `styles.css`, `FlashcardsPage.tsx` | verify:ux — „mobile study…” (3 sprawdzenia) |
| Klawiatura i fokus | Brak skip linku, słaby fokus | D18, WCAG 2.4.1 | `.skip-link` w AppShell i LessonPage, `#main-content` z `tabindex="-1"`; fokus 2,5 px solidny + jasny na ciemnych powierzchniach | `AppShell.tsx`, `LessonPage.tsx`, `styles.css` | verify:ux — „skip link…” (3 sprawdzenia) |
| Reduced motion | — | D17 | Bez zmian w mechanizmie; nowe animacje nadal w `@media (prefers-reduced-motion: no-preference)` / globalnym `reduce` | `styles.css` | verify:motion 35/35 |

### Nowe sprawdzenia automatyczne

- `scripts/verify-ux.mjs` (`npm run verify:ux`, 39 sprawdzeń): kontrast WCAG AA (desktop i mobile), miara tekstu, stan aktywny (desktop i telefon), pytanie kontrolne z klawiaturą, skip link, harmonogram powtórek end-to-end (ocena → termin → „due” → kolejka powtórki → wydłużenie odstępu), cele dotykowe 44 px, układ mobilny fiszek, brak poziomego overflow na 320–1440 px.
- `src/data/curriculum.test.ts`: 13 testów (dodano 3 dla harmonogramu i `loadProgress`).

## 6. Czego nie zmieniono i ograniczenia

- **Brak testów z użytkownikami.** Ocena opiera się na literaturze, standardach i audycie automatycznym; H1–H8 pozostają hipotezami do sprawdzenia (np. test 5–8 maturzystów, zadania: znajdź lekcję, oceń stan aktywny, ukończ sesję fiszek).
- **Harmonogram powtórek to prosta drabina 3/7/14/30/60 dni**, nie FSRS (D20): nie modeluje trudności karty ani historii pomyłek poza resetem serii; karty „do powtórki” są zawsze w kolejce (bez odkładania w czasie); nie ma przypomnień ani powiadomień — karty „na dziś” pojawiają się dopiero po otwarciu aplikacji.
- **Dane tylko w localStorage** (bez konta i synchronizacji) — na innym urządzeniu postęp i harmonogram się nie przeniosą (eksport JSON istnieje).
- **Interleaving** pozostaje opcją („Wymieszaj”), nie domyślnym trybem — zgodnie z D6 (dla par pojęcie–definicja blokowanie bywa lepsze).
- **Brak pełnych arkuszy maturalnych i zadań zamkniętych** — aplikacja ma po jednym pytaniu kontrolnym otwartym na lekcję i opis egzaminu; to ograniczenie zakresu, nie usterka.
- **Ocena „Przerobione” jest dobrowolna** i nie jest warunkowana poprawną odpowiedzią na pytanie kontrolne (świadoma decyzja: autonomia użytkownika, brak fałszywej precyzji oceniania tekstu otwartego).
- **Kontrast**: audyt objął strony i stany z listy (desktop 11, mobile 9); pomija teksty na gradientach (hero, ciemne karty), więc te zostały sprawdzone tylko wizualnie, nie liczbowo. Część kolorów pomocniczych (np. `.summary-badge` #a06a1b na #fbf2e2) nie była raportowana jako błąd, ale nie ma gwarancji kompletności poza audytowanymi ścieżkami.
- **Wydajność**: miara i kolumna nie wpłynęły na bundle; build nadal ~460 ms, ale nie mierzono czasu ładowania na wolnym telefonie.
- **Pozostałe elementy bez zmian**: nawigacja dolna (4 pozycje), układ sidebaru, egzamin, treść lekcji (128 lekcji, 255 fiszek — bez zmian merytorycznych).

## 7. Źródła

1. Roediger, H. L., & Karpicke, J. D. (2006). Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention. *Psychological Science*, 17(3), 249–255. https://doi.org/10.1111/j.1467-9280.2006.01693.x (abstrakt: Europe PMC)
2. Karpicke, J. D., & Blunt, J. R. (2011). Retrieval Practice Produces More Learning than Elaborative Studying with Concept Mapping. *Science*, 331(6018), 772–775. https://doi.org/10.1126/science.1199327
3. Adesope, O. O., Trevisan, D. A., & Sundararajan, N. (2017). Rethinking the Use of Tests: A Meta-Analysis of Practice Testing. *Review of Educational Research*, 87(3), 659–701. https://doi.org/10.3102/0034654316689306
4. Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving Students' Learning With Effective Learning Techniques: Promising Directions From Cognitive and Educational Psychology. *Psychological Science in the Public Interest*, 14(1), 4–58. https://doi.org/10.1177/1529100612453266
5. Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin*, 132(3), 354–380. https://doi.org/10.1037/0033-2909.132.3.354
6. Brunmair, M., & Richter, T. (2019). Similarity matters: A meta-analysis of interleaved learning and its moderators. *Psychological Bulletin*, 145(11), 1029–1052. https://doi.org/10.1037/bul0000209
7. Richland, L. E., Kornell, N., & Kao, L. S. (2009). The pretesting effect: Do unsuccessful retrieval attempts enhance learning? *Journal of Experimental Psychology: Applied*, 15(3), 243–253. https://doi.org/10.1037/a0016496
8. Kornell, N., & Bjork, R. A. (2008). Learning concepts and categories: Is spacing the "enemy of induction"? *Psychological Science*, 19(6), 585–592. https://doi.org/10.1111/j.1467-9280.2008.02127.x
9. Mayer, R. E. (2017). Using multimedia for e-learning. *Journal of Computer Assisted Learning*, 33(5), 403–423. https://doi.org/10.1111/jcal.12197
10. Ye, J., Su, J., Cao, Y., & Nie, L. (2023). Optimizing Spaced Repetition Schedule by Capturing the Dynamics of Memory. *IEEE Transactions on Knowledge and Data Engineering*. https://doi.org/10.1109/TKDE.2023.3251721 ; Anki Docs: https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm
11. W3C (2023–2026). Web Content Accessibility Guidelines (WCAG) 2.2 — Understanding: Contrast (Minimum) 1.4.3 https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html ; Target Size (Minimum) 2.5.8 https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html ; Visual Presentation 1.4.8 https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html ; Focus Visible 2.4.7 https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html ; Animation from Interactions 2.3.3 https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
12. W3C WAI. Making Content Usable for People with Cognitive and Learning Disabilities (COGA). https://www.w3.org/TR/coga-usable/
13. Baymard Institute (2022). Line Length: The Optimal Line Length. https://baymard.com/research-articles/line-length-readability
14. Nielsen Norman Group. Progress Indicators Make a Slow System Less Insufferable. https://www.nngroup.com/articles/progress-indicators/
15. Nielsen Norman Group. Breadcrumbs: 11 Design Guidelines for Desktop and Mobile. https://www.nngroup.com/articles/breadcrumbs/
16. Nielsen Norman Group. Response Times: The 3 Important Limits. https://www.nngroup.com/articles/response-times-3-important-limits/
17. Kivetz, R., Urminsky, O., & Zheng, Y. (2006). The Goal-Gradient Hypothesis Resurrected: Purchase Acceleration, Illusionary Goal Progress, and Customer Retention. *Journal of Marketing Research*, 43(1), 39–58. https://doi.org/10.1509/jmkr.43.1.39

Wszystkie źródła sprawdzone 29.12.2026 (abstrakty przez Europe PMC, treść stron W3C, Baymard i NN/g przez HTTP).
