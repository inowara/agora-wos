# Agora — brief dla autorów treści (WOS, matura 2027)

Pisz po polsku, na poziomie matury rozszerzonej z WOS-u, rzeczowo i konkretnie, bez moralizowania, bez zbędnych wstępów. Odbiorca: maturzysta. Treść musi być merytorycznie poprawna, zgodna z podstawą programową z 2024 r. (Dz.U. 2024 poz. 1019, załącznik nr 1, zakres rozszerzony) i aktualnym stanem wiedzy na 29 grudnia 2026 r.

## Pliki i format

- Każdy dział to osobny plik `src/data/sections/sNN-<slug>.ts`.
- Plik eksportuje lekcje i fiszki:
  `import type { Flashcard, RawLesson } from '../types'`
  `export const sectionN: RawLesson[] = [...]`
  `export const cardsN: Flashcard[] = [...]`
  gdzie N to numer działu (np. `section6`, `cards6`).
- `RawLesson`: `{ id, sectionId, number, title, official, lead, content, check: { question, answer } }`.
- `id` w formacie `VI-1`, `VI-2` itd.; `sectionId` to rzymski numer działu; `number` od 1; kolejność zgodna z Dz.U.
- `official` = dosłowny fragment wymagania szczegółowego z CKE/Dz.U. (bez „Uczeń:”, z małej litery, zakończony średnikiem lub kropką). Źródło: `research/cke_wymagania_wos.txt`. Nie skracaj i nie parafrazuj `official`.
- `lead`: 1–2 zdania wprowadzające, ciekawe, bez clickbaitu.
- `content`: 160–300 słów (wyjątkowo do 340 przy tabeli), zbudowane z:
  - nagłówków `## ...` (2–3 na lekcję; pierwszy blok może być bez nagłówka),
  - akapitów,
  - list `- ...` lub `1. ...`,
  - tabel `| A | B |` z separatorem `| --- | --- |`,
  - pogrubień `**pojęcie**` i kursywy `*termin*`,
  - calloutów w jednej linii: `> **Zapamiętaj:** ...`, `> **Na maturze:** ...`, `> **Przykład:** ...`, `> **Definicja:** ...`, `> **Uwaga:** ...`.
- Bez HTML, obrazków, linków, komentarzy w kodzie, zagnieżdżonych list, pustych calloutów. W komórkach tabel nie używaj znaku `|`.
- `check`: jedno pytanie sprawdzające i zwięzła, poprawna odpowiedź (1–3 zdania).
- Fiszki: `{ id, sectionId, lessonId, term, definition }`.
  - `id`: unikalny slug po polsku/ASCII z prefiksem działu, np. `vi-1-spoleczenstwo-obywatelskie` (tylko małe litery, cyfry, myślniki).
  - `lessonId` musi wskazywać istniejącą lekcję. Każda lekcja ma co najmniej 1 fiszkę; lekcje z wieloma pojęciami — 2–4.
  - `definition`: 12–35 słów, precyzyjna, bez powtarzania terminu jako jedynej treści.
  - Docelowa liczba fiszek na dział: VI 14, VII 16, VIII 18, IX 14, X 16, XI 30, XII 16, XIII 16, XIV 12, XV 18. Łącznie min. 1 na lekcję.

## Styl

- Pisz jak dobry podręcznik i korepetytor: pojęcie → wyjaśnienie → przykład → pułapka egzaminacyjna.
- Unikaj ogólników („ważne jest, aby…”). Każdy akapit ma wnosić konkret.
- Nie koloryzuj faktów, nie wymyślaj liczb ani nazwisk. Jeśli liczba może być niepewna, użyj „ok.” lub pomiń.
- Nazwy własne, daty, instytucje i pojęcia muszą być zapisane poprawnie (polskie znaki, myślniki, cudzysłowy „…”).
- Nie umieszczaj informacji o aplikacji ani reklam.

## Ustalenia faktograficzne (stan na 29.12.2026)

- Prezydent RP: Karol Nawrocki (od 6 sierpnia 2025). Premier: Donald Tusk. Marszałek Sejmu: Włodzimierz Czarzasty (Lewica, od 18 listopada 2025). Marszałek Senatu: Małgorzata Kidawa-Błońska (KO).
- Sejm X kadencji — kluby i koła (ok., stan 29.12.2026): KO 154, PiS 147, Rozwój Plus 41, PSL-Trzecia Droga 32, Lewica 21, Konfederacja 16, Centrum 15, Polska 2050 15, Razem 4, Demokracja Bezpośrednia 3, Konfederacja Korony Polskiej 3, 9 posłów niezrzeszonych. W treści lekcji XIII.5 można podać najważniejsze partie i liderów, z zastrzeżeniem, że stan się zmienia:
  - KO — Donald Tusk; PiS — Jarosław Kaczyński; PSL — Władysław Kosiniak-Kamysz; Nowa Lewica (klub Lewica) — Włodzimierz Czarzasty; Konfederacja (Nowa Nadzieja + Ruch Narodowy) — Sławomir Mentzen i Krzysztof Bosak; Polska 2050 — Paweł Śliz (od 2 grudnia 2026); Unia Centrum (klub Centrum) — Paulina Hennig-Kloska; Razem — Adrian Zandberg i Aleksandra Owca (współprzewodniczący); Konfederacja Korony Polskiej Grzegorza Brauna — Grzegorz Braun; Demokracja Bezpośrednia — koło poselskie (Paweł Kukiz, Jarosław Sachajko jako przewodniczący koła); Rozwój Plus — klub parlamentarny związany z Mateuszem Morawieckim (stowarzyszenie Ruch Mateusza Morawieckiego; nie mieszać z partią o podobnej nazwie zarejestrowaną przez inne osoby).
- Język regionalny: tylko kaszubski. Ustawę o języku śląskim Sejm uchwalił 9 stycznia 2026, Senat przyjął bez poprawek 21 stycznia 2026, Prezydent zawetował 12 lutego 2026. Nie pisz, że śląski jest językiem regionalnym.
- Nowa ustawa o dochodach JST obowiązuje od 1 stycznia 2025: udziały w PIT: gmina 7,0%, miasto na prawach powiatu 8,6%, powiat 2,0%, województwo 0,35%; w CIT: 1,6%, 2,2%, 1,7%, 2,3% (liczone od dochodów podatników). Kategorie dochodów JST: dochody własne, subwencja ogólna, dotacje celowe (art. 167 ust. 2 Konstytucji).
- Budżet państwa 2026 (plan): dochody 647,2 mld zł, wydatki 918,9 mld zł, deficyt 271,7 mld zł. Największe dochody: VAT 341,5 mld zł, akcyza 103,3 mld zł, CIT 80,4 mld zł, PIT 32,0 mld zł. Największe wydatki: ubezpieczenia społeczne 196,0 mld zł, różne rozliczenia 162,5 mld zł, obrona narodowa 109,2 mld zł, rodzina 97,9 mld zł, obsługa długu 90,4 mld zł, ochrona zdrowia 54,2 mld zł. Podawaj jako „plan na 2026 r.” i zaokrąglaj.
- Trybunał Konstytucyjny: 15 sędziów wybieranych indywidualnie przez Sejm na 9 lat, bez ponownego wyboru; Prezesa i Wiceprezesa powołuje Prezydent spośród kandydatów Zgromadzenia Ogólnego Sędziów TK. NIK: Prezes powoływany przez Sejm za zgodą Senatu na 6 lat, może być powołany ponownie tylko raz. RPO: powoływany przez Sejm za zgodą Senatu na 5 lat. KRRiT: członkowie powoływani przez Sejm, Senat i Prezydenta (5 członków: 2+2+1).
- Budżet: inicjatywa wyłącznie Rady Ministrów (art. 221), projekt najpóźniej 3 miesiące przed rokiem budżetowym (art. 222); Senat 20 dni i tylko poprawki (art. 223); Prezydent 7 dni, podpisuje albo kieruje do TK, bez prawa weta (art. 224); jeśli w 4 miesiące od przedłożenia projektu ustawa nie trafi do Prezydenta, Prezydent może skrócić kadencję Sejmu (art. 225); rząd składa sprawozdanie w 5 miesięcy po roku, Sejm po opinii NIK udziela absolutorium (art. 226).
- Konstytucja: art. 82 — wierność RP i troska o dobro wspólne; art. 83 — przestrzeganie prawa; art. 84 — ciężary i świadczenia publiczne, w tym podatki; art. 85 — obrona Ojczyzny (możliwa służba zastępcza); art. 86 — dbałość o środowisko.
- Parlament Europejski (kadencja 2024–2029): 8 grup — EPP, S&D, PfE, ECR, Renew, Greens/EFA, The Left, ESN. Największe: EPP (ok. 185), S&D (ok. 135), PfE (ok. 85), ECR (ok. 83), Renew (ok. 73), Greens/EFA (ok. 53), The Left (ok. 45), ESN (ok. 27). Polska ma 53 eurodeputowanych: EPP 23 (KO 20, PSL 2, 1 niezależny), ECR 20 (PiS 18, Rozwój Plus 2), S&D 3, PfE 3, ESN 2, Renew 1, niezrzeszeni 1. Liczby podawaj z „ok.” albo ogranicz do najważniejszych.
- Matura 2027 z WOS: 12 maja 2027 (środa), godz. 9:00; termin dodatkowy 7 czerwca 2027; 180 minut; 50 punktów (arkusz dla większości zdających, którzy zaczęli szkołę ponadpodstawową w 2022/2023); poziom rozszerzony jako przedmiot dodatkowy; jedno zadanie rozszerzonej odpowiedzi za 5 lub 7 pkt; wiązki 2–4 zadań i zadania pojedyncze; 15 działów, 128 wymagań szczegółowych. (Szczegóły egzaminu nie muszą trafiać do lekcji przedmiotowych.)

## Lista lekcji (id — tytuł)

Pliki i eksporty:
- VI → `src/data/sections/s06-spoleczenstwo-obywatelskie.ts`, `section6`, `cards6`
- VII → `src/data/sections/s07-migracje.ts`, `section7`, `cards7`
- VIII → `src/data/sections/s08-polityka.ts`, `section8`, `cards8`
- IX → `src/data/sections/s09-komunikowanie.ts`, `section9`, `cards9`
- X → `src/data/sections/s10-prawo.ts`, `section10`, `cards10`
- XI → `src/data/sections/s11-ustroj.ts`, `section11`, `cards11`
- XII → `src/data/sections/s12-formy-ustroju.ts`, `section12`, `cards12`
- XIII → `src/data/sections/s13-komunizm.ts`, `section13`, `cards13`
- XIV → `src/data/sections/s14-polityka-zagraniczna.ts`, `section14`, `cards14`
- XV → `src/data/sections/s15-swiat.ts`, `section15`, `cards15`

Tytuły lekcji (możesz doprecyzować, ale zachowaj id i kolejność):
- VI-1 Społeczeństwo obywatelskie i polskie tradycje
- VI-2 Współczesne przykłady społeczeństwa obywatelskiego
- VI-3 Organizacje pozarządowe — kierunki i formy
- VI-4 Stowarzyszenia, fundacje i OPP
- VI-5 Projekt działań na rzecz wspólnoty lokalnej
- VI-6 Spółdzielczość i rodzaje spółdzielni
- VI-7 Związki zawodowe i organizacje interesów
- VII-1 Migracja, imigracja, emigracja, repatriacja
- VII-2 Przemieszczenia ludności na ziemiach polskich XX–XXI w.
- VII-3 Repatriacja Polaków; repatriacja a wysiedlenie
- VII-4 Największe skupiska Polaków na świecie
- VII-5 Wkład emigracji w polskie życie narodowe
- VII-6 Karta Polaka
- VII-7 Współczesne ruchy migracyjne na świecie
- VII-8 Niż i wyż demograficzny
- VII-9 Wzrost demograficzny a rozwój Polski
- VII-10 Globalne tendencje demograficzne
- VIII-1 Kultura polityczna
- VIII-2 Polityka i myśl polityczna
- VIII-3 Współczesne kierunki myśli politycznej
- VIII-4 Totalitaryzm i autorytaryzm
- VIII-5 ZSRS i III Rzesza — systemy totalitarne
- VIII-6 Faszyzm — pojęcie i konteksty
- VIII-7 Populizm we współczesnej polityce
- VIII-8 Państwo demokratyczne na przykładzie III RP
- VIII-9 Kultura jako spoiwo wspólnoty politycznej
- VIII-10 Postawy Polaków wobec instytucji i polityków
- IX-1 Komunikacja społeczna
- IX-2 Media i cyfrowa rewolucja
- IX-3 Socjotechnika, propaganda, marketing polityczny
- IX-4 Dyfamacja
- IX-5 Soft power i wizerunek państwa
- IX-6 Promocja kultury i wizerunku za granicą
- IX-7 Ograniczanie swobody wypowiedzi
- IX-8 Wolność słowa a odpowiedzialność
- X-1 Źródła prawa i dziedzictwo Europy
- X-2 System prawa — zasady i gałęzie
- X-3 Prawa człowieka i cywilizacja zachodnia
- X-4 Generacje praw człowieka i dokumenty
- X-5 Wolność człowieka — urzeczywistnienie i granice
- XI-1 Demokratyczne państwo prawne
- XI-2 Polskie tradycje konstytucyjne
- XI-3 Tło uchwalenia Konstytucji z 1997 r.
- XI-4 Preambuła Konstytucji RP
- XI-5 Organy władzy i relacje między nimi
- XI-6 Proces legislacyjny
- XI-7 Organy kontroli państwowej i sądownictwo konstytucyjne
- XI-8 Prawa człowieka i obywatela w Konstytucji
- XI-9 Prawo wyborcze — pięć przymiotników i próg
- XI-10 Organy Sejmu i Senatu
- XI-11 Aktualni marszałkowie Sejmu i Senatu
- XI-12 Pierwsze, drugie i trzecie czytanie ustawy
- XI-13 Komisje sejmowe i senackie
- XI-14 Kworum parlamentarne
- XI-15 Pozaustawodawcza rola parlamentu
- XI-16 Demokracja bezpośrednia w Konstytucji
- XI-17 Rodzina i małżeństwo w Konstytucji
- XI-18 Samorząd terytorialny i jego tradycje
- XI-19 Gmina, powiat i województwo
- XI-20 Finanse publiczne, polityki gospodarcze i publiczne
- XI-21 Budżet państwa — dochody i wydatki
- XI-22 Finanse samorządu terytorialnego
- XI-23 Analiza budżetu gminy i powiatu
- XII-1 Głowy współczesnych republik i prerogatywy prezydenta RP
- XII-2 Monarchie współczesne
- XII-3 System parlamentarno-gabinetowy (UK) i kanclerski (Niemcy)
- XII-4 System prezydencki (USA) i parlamentarno-prezydencki (Francja)
- XII-5 Parlamentarno-komitetowy (Szwajcaria) i superprezydencki (Rosja)
- XII-6 Funkcje legislatywy
- XIII-1 Bilans rządów komunistycznych w Polsce
- XIII-2 Przełom 1989 r. w Polsce i Europie Środkowej
- XIII-3 Spór o dziedzictwo komunizmu po 1989 r.
- XIII-4 Partie polityczne i ich finansowanie
- XIII-5 Partie w parlamencie i ich liderzy
- XIII-6 Transformacja gospodarcza po 1989 r.
- XIII-7 Prywatyzacja, reprywatyzacja, powszechne uwłaszczenie
- XIII-8 Postkomunizm
- XIII-9 Uwłaszczenie nomenklatury i kapitalizm polityczny
- XIII-10 Sejmowa komisja śledcza
- XIII-11 Główne linie sporu politycznego do 2015 r.
- XIV-1 Zmiany geopolityczne po 1989 r.
- XIV-2 NATO (1999) i Unia Europejska (2004)
- XIV-3 Grupa Wyszehradzka, Trójmorze, Ukraina i Białoruś
- XIV-4 Polska w organizacjach międzynarodowych
- XIV-5 Pomoc humanitarna i wsparcie prześladowanych
- XIV-6 Sprawiedliwa transformacja energetyczna i zeroemisyjność
- XV-1 Kto i dlaczego wygrał „zimną wojnę”?
- XV-2 Nadzieje i obawy po 1989 r. — Fukuyama i Jan Paweł II
- XV-3 Ludobójstwo — Rwanda i Srebrenica
- XV-4 Wzrost znaczenia Chin
- XV-5 Wojna hybrydowa
- XV-6 Cyberwojna
- XV-7 Integracja europejska po 1989 r.
- XV-8 Główne organy Unii Europejskiej
- XV-9 Budżet i fundusze UE w Polsce
- XV-10 Siły polityczne w Parlamencie Europejskim
- XV-11 Europejska polityka klimatyczna