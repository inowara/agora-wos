import type { Flashcard, RawLesson } from '../types'

export const section12: RawLesson[] = [
  {
    id: 'XII-1',
    sectionId: 'XII',
    number: 1,
    title: 'Głowy współczesnych republik i prerogatywy prezydenta RP',
    official: 'analizuje sposób wyboru i charakteryzuje formę (jednoosobowa lub kolegialna) głowy państwa we współczesnych republikach; odróżnia prerogatywy Prezydenta Rzeczypospolitej Polskiej od innych jego uprawnień;',
    lead: 'Głowa państwa może być wybierana bezpośrednio lub pośrednio, a jej urząd mieć charakter jednoosobowy albo kolegialny. W Polsce od 6 sierpnia 2025 r. Prezydentem RP jest Karol Nawrocki, wybierany w wyborach powszechnych na 5 lat.',
    content: `
## Republika: wybór i forma głowy państwa

W republice głowa państwa wywodzi władzę z wyboru, a nie z dziedziczenia, i sprawuje ją przez określoną kadencję. Wybór jest **bezpośredni** (Polska, Francja, Austria, Brazylia) lub **pośredni** — przez parlament albo specjalne zgromadzenie (Niemcy: Zgromadzenie Federalne; Włochy: parlament z delegatami regionów; Czechy, Węgry). W USA prezydenta wybiera formalnie **Kolegium Elektorów** (538 elektorów, 270 głosów do wygranej), choć praktycznie jest to wybór powszechny.

Głowa państwa może być **jednoosobowa** (Polska, Francja, USA) albo **kolegialna**. Przykłady organów kolegialnych to szwajcarska Rada Federalna (7 członków), Prezydium Bośni i Hercegowiny (3 osoby) oraz dwóch kapitanów regentów San Marino.

| Państwo | Głowa państwa | Sposób wyboru |
| --- | --- | --- |
| Polska | Prezydent RP | wybory powszechne, większościowe, 2 tury |
| Niemcy | Prezydent Federalny | Zgromadzenie Federalne |
| USA | Prezydent | Kolegium Elektorów |
| Szwajcaria | Rada Federalna | Zgromadzenie Federalne, 7 osób |

## Prezydent RP: prerogatywy i kontrasygnata

Prezydent RP jest wybierany w wyborach powszechnych na 5 lat i może sprawować urząd najwyżej dwie kadencje (art. 127 Konstytucji). Zgodnie z art. 144 jego akty urzędowe wymagają podpisu Prezesa Rady Ministrów, który ponosi za nie odpowiedzialność polityczną przed Sejmem (**kontrasygnata**). Wyjątkiem są **prerogatywy** z art. 144 ust. 3 — 30 uprawnień niewymagających kontrasygnaty.

Należą do nich m.in.: desygnowanie i powoływanie premiera, inicjatywa ustawodawcza, podpisywanie albo odmowa podpisania ustawy, zarządzanie referendum, orędzie do Sejmu, Senatu lub Zgromadzenia Narodowego, wnioski do Trybunału Konstytucyjnego i NIK, powoływanie sędziów, prawo łaski, nadawanie obywatelstwa, powoływanie Pierwszego Prezesa SN, Prezesa i Wiceprezesa TK oraz Prezesa NSA, a także powoływanie członków Rady Polityki Pieniężnej i KRRiT.

Kontrasygnaty wymagają natomiast m.in. ratyfikacja umów międzynarodowych, mianowanie ambasadorów oraz powoływanie ministrów poza premierem.

> **Zapamiętaj:** Prerogatywa to nie każde uprawnienie prezydenta, lecz wyłącznie akt z art. 144 ust. 3, który nie potrzebuje podpisu premiera. Prezydent nie ma domniemania kompetencji — działa tylko tam, gdzie pozwala mu Konstytucja i ustawy.
`,
    check: {
      question: 'Czym są prerogatywy Prezydenta RP i czym różnią się od pozostałych jego uprawnień?',
      answer: 'Prerogatywy to 30 uprawnień wyliczonych w art. 144 ust. 3 Konstytucji, których akty urzędowe nie wymagają kontrasygnaty premiera. Pozostałe akty Prezydenta wymagają podpisu Prezesa Rady Ministrów, który ponosi za nie odpowiedzialność polityczną przed Sejmem.',
    },
  },
  {
    id: 'XII-2',
    sectionId: 'XII',
    number: 2,
    title: 'Monarchie współczesne',
    official: 'przedstawia, odwołując się do współczesnych przykładów, typologie współczesnych monarchii ze względu na pozycję głowy państwa (absolutna, konstytucyjna, parlamentarna);',
    lead: 'Monarchia nie zawsze oznacza dziś władzę absolutną. Współczesne monarchie różnią się przede wszystkim tym, ile realnej władzy zachowuje monarcha wobec parlamentu i rządu.',
    content: `
## Czym jest monarchia?

**Monarchia** to forma rządów, w której głową państwa jest monarcha, zwykle sprawujący urząd dożywotnio i dziedzicznie. Istnieją też monarchie elekcyjne: w Malezji króla wybiera konferencja sułtanów, a w Watykanie papieża wybiera konklawe. Współcześnie monarchie dzielimy ze względu na **pozycję monarchy** na absolutne, konstytucyjne i parlamentarne.

## Monarchia absolutna i konstytucyjna

W **monarchii absolutnej** monarcha skupia całą władzę ustawodawczą, wykonawczą i sądowniczą, a konstytucja (jeśli istnieje) nie ogranicza go skutecznie. Przykładami są **Arabia Saudyjska** (władza króla oparta na prawie islamskim, Rada Konsultacyjna o charakterze doradczym), **Oman**, **Brunei** i **Eswatini**. Watykan jest monarchią absolutną elekcyjną o charakterze teokratycznym.

W **monarchii konstytucyjnej** (dualistycznej) monarcha działa w ramach konstytucji, ale zachowuje realny wpływ na rząd: powołuje premiera lub ministrów, rozwiązuje parlament, dowodzi siłami zbrojnymi, czasem ma prawo weta. Przykładami są **Maroko**, **Jordania**, **Liechtenstein** i **Monako**. W Liechtensteinie książę może odrzucić ustawę i rozwiązać parlament.

## Monarchia parlamentarna

W **monarchii parlamentarnej** monarcha „panuje, ale nie rządzi”: pełni funkcje reprezentacyjne, a władzę wykonawczą sprawuje rząd odpowiedzialny przed parlamentem. Akty monarchy wymagają zwykle kontrasygnaty premiera i są podejmowane na wniosek rządu. Do przykładów należą **Wielka Brytania** (Karol III), **Hiszpania**, **Szwecja**, **Norwegia**, **Dania**, **Holandia**, **Belgia** i **Japonia**. Monarcha zachowuje tzw. uprawnienia rezerwowe (np. powołanie premiera w sytuacji kryzysu), ale korzysta z nich według konwencji konstytucyjnych.

> **Na maturze:** Odróżniaj monarchię konstytucyjną od parlamentarnej: w pierwszej monarcha nadal rządzi i współdzieli władzę z parlamentem, w drugiej jest symbolem jedności państwa, a rządzi gabinet.
`,
    check: {
      question: 'Podaj różnicę między monarchią konstytucyjną a parlamentarną i po jednym przykładzie każdej z nich.',
      answer: 'W monarchii konstytucyjnej monarcha zachowuje realny wpływ na władzę (np. Maroko lub Liechtenstein), a w parlamentarnej panuje, ale nie rządzi — władzę wykonawczą sprawuje gabinet odpowiedzialny przed parlamentem (np. Wielka Brytania lub Hiszpania).',
    },
  },
  {
    id: 'XII-3',
    sectionId: 'XII',
    number: 3,
    title: 'System parlamentarno-gabinetowy (UK) i kanclerski (Niemcy)',
    official: 'charakteryzuje systemy polityczne oparte na współpracy legislatywy i egzekutywy – parlamentarno-gabinetowy (na przykładzie Zjednoczonego Królestwa Wielkiej Brytanii i Irlandii Północnej) i kanclerski (na przykładzie Republiki Federalnej Niemiec); wykazuje, że elementy tych systemów obowiązują w Rzeczypospolitej Polskiej;',
    lead: 'Wielka Brytania i Niemcy łączą silną egzekutywę z odpowiedzialnością rządu przed parlamentem. Polska zapożyczyła z obu modeli kilka rozwiązań ustrojowych.',
    content: `
## System parlamentarno-gabinetowy — Wielka Brytania

W **systemie parlamentarno-gabinetowym** legislatywa i egzekutywa współpracują, a rząd wyłania się z większości parlamentarnej i ponosi przed parlamentem odpowiedzialność polityczną. W Zjednoczonym Królestwie premier jest liderem partii większości w **Izbie Gmin** (650 posłów, wybory jednomandatowe w jednej turze). **Izba Lordów** składa się z parów i biskupów; może opóźniać ustawy, ale nie może ich trwale zablokować. Gabinet działa kolegialnie i solidarnie odpowiada przed Izbą Gmin, która może uchwalić wotum nieufności. Monarcha powołuje premiera, ale zgodnie z konwencją wyznacza osobę zdolną uzyskać większość. Konstytucja Wielkiej Brytanii jest niepisana — tworzą ją ustawy, precedensy i konwencje.

## System kanclerski — Niemcy

W **systemie kanclerskim** centrum egzekutywy jest silny kanclerz, wybierany przez Bundestag na wniosek Prezydenta Federalnego. **Bundestag** (wybory mieszane proporcjonalne z progiem 5%) kontroluje rząd, ale może obalić kanclerza tylko przez **konstruktywne wotum nieufności** — jednocześnie wybierając jego następcę (art. 67 Ustawy Zasadniczej). Kanclerz wyznacza kierunki polityki (*Richtlinienkompetenz*), a ministrowie działają w ramach tych wytycznych. **Bundesrat** reprezentuje rządy 16 krajów związkowych. Prezydent Federalny pełni funkcje głównie reprezentacyjne.

| Cecha | Wielka Brytania | Niemcy |
| --- | --- | --- |
| egzekutywa | gabinet i premier z większości | kanclerz i rząd federalny |
| parlament | Izba Gmin + Izba Lordów | Bundestag + Bundesrat |
| obalenie rządu | wotum nieufności | konstruktywne wotum nieufności |
| głowa państwa | monarcha ceremonialny | prezydent federalny |

## Elementy w Rzeczypospolitej Polskiej

Polska łączy rozwiązania parlamentarno-gabinetowe i kanclerskie: rząd jest powoływany przez Prezydenta, ale musi uzyskać **wotum zaufania** Sejmu (art. 154), odpowiada przed Sejmem i może zostać obalony konstruktywnym wotum nieufności; premier kieruje pracami Rady Ministrów i reprezentuje ją na zewnątrz. Prezydent ma jednak także uprawnienia typowe dla systemów prezydenckich, a jego akty poza prerogatywami wymagają kontrasygnaty premiera.

> **Zapamiętaj:** W systemie parlamentarno-gabinetowym rząd wyłania się z większości parlamentarnej, a w kanclerskim kluczowa jest silna pozycja kanclerza i konstruktywne wotum nieufności.
`,
    check: {
      question: 'Jakie elementy systemu parlamentarno-gabinetowego i kanclerskiego występują w Polsce?',
      answer: 'Rząd jest powoływany przez Prezydenta, ale wymaga wotum zaufania Sejmu, odpowiada przed Sejmem i może zostać obalony konstruktywnym wotum nieufności, a premier kieruje pracami Rady Ministrów — to elementy parlamentarno-gabinetowe i kanclerskie.',
    },
  },
  {
    id: 'XII-4',
    sectionId: 'XII',
    number: 4,
    title: 'System prezydencki (USA) i parlamentarno-prezydencki (Francja)',
    official: 'charakteryzuje systemy ze szczególną rolą prezydenta – klasyczny prezydencki (na przykładzie Stanów Zjednoczonych Ameryki) i parlamentarno-prezydencki (na przykładzie Republiki Francuskiej); wykazuje, że elementy drugiego z tych systemów obowiązują w Rzeczypospolitej Polskiej;',
    lead: 'Stany Zjednoczone dają prezydentowi własny mandat i pełnię egzekutywy, Francja łączy silną głowę państwa z odpowiedzialnością rządu przed parlamentem. Polska ustrojowo jest bliższa Francji niż USA.',
    content: `
## System prezydencki — Stany Zjednoczone

W **systemie prezydenckim** władze są rozdzielone, ale wzajemnie się kontrolują (*checks and balances*). Prezydent USA jest głową państwa i rządu, wybierany na 4 lata przez **Kolegium Elektorów** (538 elektorów, 270 głosów do wygranej), może być wybrany najwyżej dwa razy. Nie ponosi odpowiedzialności politycznej przed Kongresem — można go odwołać tylko w trybie **impeachmentu** za zdradę, łapownictwo lub inne ciężkie przestępstwa (większość 2/3 Senatu). Kongres tworzą Izba Reprezentantów (435 członków, 2 lata) i Senat (100 senatorów, 6 lat). Prezydent nie może rozwiązać Kongresu. Prezydent ma weto ustawodawcze, które Kongres może odrzucić większością 2/3 w obu izbach; traktaty wymagają zgody 2/3 Senatu, a nominacje — większości Senatu. Sąd Najwyższy (9 sędziów na całe życie) kontroluje zgodność prawa z Konstytucją.

## System parlamentarno-prezydencki — Francja

We Francji V Republiki (konstytucja z 4 października 1958 r.) prezydent ma silną pozycję, a rząd odpowiada przed Zgromadzeniem Narodowym. Prezydent jest wybierany bezpośrednio na 5 lat (najwyżej dwie kadencje z rzędu), mianuje premiera, może rozwiązać Zgromadzenie Narodowe, zarządzić referendum, stosować szczególne uprawnienia w stanie zagrożenia (art. 16) i odwoływać się do Rady Konstytucyjnej. Gdy premier i większość parlamentarna należą do obozu przeciwnego niż prezydent, powstaje **koabitacja** — prezydent zachowuje politykę zagraniczną i obronną, a rząd kieruje polityką wewnętrzną. Parlament tworzą Zgromadzenie Narodowe (577 posłów, 5 lat) i Senat (wybór pośredni).

## Elementy systemu francuskiego w Polsce

W Polsce obowiązują elementy systemu parlamentarno-prezydenckiego: Prezydent jest wybierany w wyborach powszechnych, ma własne prerogatywy i weto ustawodawcze (art. 122), może rozwiązać Sejm w określonych sytuacjach i zarządzić referendum. Jednocześnie rząd ponosi odpowiedzialność przed Sejmem, a akty prezydenta co do zasady wymagają kontrasygnaty premiera — dlatego ustrój RP określa się jako parlamentarno-gabinetowy z elementami prezydenckimi (półprezydencki).

> **Zapamiętaj:** W USA prezydent nie odpowiada przed Kongresem, a we Francji rząd odpowiada przed parlamentem.
`,
    check: {
      question: 'Jakie elementy systemu parlamentarno-prezydenckiego występują w Polsce?',
      answer: 'Prezydent jest wybierany bezpośrednio, ma prerogatywy, weto ustawodawcze i może rozwiązać Sejm w określonych sytuacjach, ale rząd odpowiada przed Sejmem, a akty prezydenta wymagają kontrasygnaty premiera.',
    },
  },
  {
    id: 'XII-5',
    sectionId: 'XII',
    number: 5,
    title: 'Parlamentarno-komitetowy (Szwajcaria) i superprezydencki (Rosja)',
    official: 'charakteryzuje systemy polityczne z zachwianym podziałem władzy – parlamentarno-komitetowy (na przykładzie Konfederacji Szwajcarii) i superprezydencki (na przykładzie Federacji Rosyjskiej); przedstawia instytucjonalne warunki funkcjonowania demokracji w takich systemach;',
    lead: 'Szwajcaria i Rosja pokazują, że podobna etykieta ustrojowa nie przesądza o demokratyczności. W Szwajcarii brak klasycznego podziału władzy równoważą referenda i federalizm, w Rosji przeważa wola prezydenta.',
    content: `
## System parlamentarno-komitetowy — Szwajcaria

W **systemie parlamentarno-komitetowym** parlament wybiera egzekutywę na stałą kadencję i nie może jej odwołać. W Konfederacji Szwajcarskiej **Zgromadzenie Federalne** (Rada Narodowa — 200 posłów, Rada Kantonów — 46 przedstawicieli) wybiera na 4 lata **Radę Federalną** z 7 osób. Jest ona kolegialną głową państwa i rządem, a jej przewodniczący zmienia się co roku. Nie istnieje wotum nieufności ani rozwiązanie parlamentu. System równoważą **demokracja bezpośrednia** (referenda i inicjatywy ludowe), federalizm 26 kantonów, niezawisłe sądy i autonomia gmin.

## System superprezydencki — Rosja

W **systemie superprezydenckim** prezydent dominuje nad parlamentem i rządem. W Federacji Rosyjskiej konstytucja z 1993 r. daje prezydentowi prawo wyznaczania głównych kierunków polityki wewnętrznej i zagranicznej, wydawania dekretów, inicjatywy ustawodawczej, weta oraz rozwiązania Dumy w określonych sytuacjach. Poprawki z 2020 r. wyzerowały dotychczasowe kadencje urzędującego prezydenta, umożliwiając mu sprawowanie urzędu do 2036 r. Duma Państwowa (450 deputowanych) i Rada Federacji mają ograniczoną zdolność kontroli egzekutywy, a życie polityczne cechuje „pion władzy”, kontrola mediów i ograniczanie opozycji.

## Warunki instytucjonalne demokracji

Do instytucjonalnych warunków demokracji należą: realny podział i równowaga władz, niezawisłe sądownictwo z kontrolą konstytucyjności, wolne i uczciwe wybory, pluralizm mediów, wolność zrzeszania się, silne społeczeństwo obywatelskie i odpowiedzialność polityczna rządzących. Szwajcaria spełnia je dzięki referendom, federalizmowi i rotacji, mimo nietypowego układu władz. Rosja tych warunków nie zapewnia — jest klasyfikowana jako reżim autorytarny, mimo republikańskiej formy i formalnych instytucji.

> **Zapamiętaj:** Etykieta ustrojowa nie przesądza o demokratyczności. Szwajcaria to demokracja bez klasycznego podziału władzy, a Rosja — autorytaryzm z prezydencką fasadą.
`,
    check: {
      question: 'Dlaczego Szwajcaria jest uznawana za demokrację, mimo zachwianego podziału władzy, a Rosja nie?',
      answer: 'W Szwajcarii władzę równoważą referenda, federalizm, niezawisłe sądy i rotacja w Radzie Federalnej; w Rosji brak realnego podziału władz, wolnych wyborów i pluralizmu mediów, dlatego system ma charakter autorytarny.',
    },
  },
  {
    id: 'XII-6',
    sectionId: 'XII',
    number: 6,
    title: 'Funkcje legislatywy',
    official: 'charakteryzuje funkcje legislatywy: ustrojodawczą, ustawodawczą, kontrolną i kreacyjną; wskazuje kompetencje parlamentu w Rzeczypospolitej Polskiej w ramach poszczególnych funkcji.',
    lead: 'Parlament nie tylko uchwala ustawy. Zmienia konstytucję, kontroluje rząd, wybiera inne organy państwa i rozlicza wykonanie budżetu — dlatego mówimy o czterech funkcjach legislatywy.',
    content: `
## Cztery funkcje legislatywy

**Legislatywa** to organy stanowiące prawo, przede wszystkim parlament. Wyróżniamy cztery funkcje parlamentu:

- **ustrojodawcza** — stanowienie i zmiana konstytucji; w RP Sejm i Senat uchwalają ustawę o zmianie Konstytucji kwalifikowaną większością (art. 235), a projekt mogą złożyć m.in. 1/5 posłów, Senat i Prezydent;
- **ustawodawcza** — stanowienie ustaw zwykłych i budżetu; Sejm uchwala ustawy zwykłą większością przy kworum, Senat może wnieść poprawki lub odrzucić ustawę, a Prezydent podpisuje ją lub kieruje do TK albo odmawia podpisu (weto, które Sejm może odrzucić większością 3/5 ustawowej liczby posłów);
- **kontrolna** — nadzór nad rządem i administracją: wotum nieufności, absolutorium z wykonania budżetu, interpelacje, zapytania, wnioski o informację, komisje śledcze (art. 111), rozpatrywanie sprawozdań NIK;
- **kreacyjna** — powoływanie i odwoływanie innych organów: Sejm wybiera m.in. 15 sędziów TK, Prezesa NIK i RPO (za zgodą Senatu), 2 z 5 członków KRRiT, 3 z 9 członków RPP oraz 16 członków Trybunału Stanu; Senat wyraża zgodę na powołanie RPO i Prezesa NIK.

## Zestawienie funkcji

| Funkcja | Istota | Przykład kompetencji Sejmu |
| --- | --- | --- |
| ustrojodawcza | zmiana Konstytucji | uchwalenie nowelizacji Konstytucji |
| ustawodawcza | tworzenie prawa | uchwalenie ustawy zwykłej i budżetu |
| kontrolna | nadzór nad egzekutywą | wotum nieufności, absolutorium, komisja śledcza |
| kreacyjna | wybór organów | wybór sędziów TK, RPO, Prezesa NIK |

> **Na maturze:** Gdy pytanie dotyczy funkcji kontrolnej, nie ograniczaj się do wotum nieufności. Wymień też absolutorium, interpelacje, komisje śledcze i NIK. Pamiętaj, że funkcję ustrojodawczą odróżnia się od zwykłego ustawodawstwa.
`,
    check: {
      question: 'Wymień cztery funkcje legislatywy i podaj po jednym przykładzie kompetencji Sejmu w każdej z nich.',
      answer: 'Ustrojodawcza — uchwalenie zmiany Konstytucji; ustawodawcza — uchwalenie ustawy i budżetu; kontrolna — wotum nieufności, absolutorium, komisja śledcza; kreacyjna — wybór sędziów TK, RPO lub Prezesa NIK.',
    },
  },
]

export const cards12: Flashcard[] = [
  {
    id: 'xii-1-prerogatywa',
    sectionId: 'XII',
    lessonId: 'XII-1',
    term: 'prerogatywa Prezydenta RP',
    definition: 'Uprawnienie z art. 144 ust. 3 Konstytucji RP, którego urzędowy akt Prezydent wydaje bez kontrasygnaty Prezesa Rady Ministrów; jest ich trzydzieści, m.in. powołanie premiera i weto.',
  },
  {
    id: 'xii-1-kontrasygnata',
    sectionId: 'XII',
    lessonId: 'XII-1',
    term: 'kontrasygnata',
    definition: 'Podpis Prezesa Rady Ministrów pod aktem urzędowym Prezydenta RP, wymagany dla jego ważności; premier ponosi wtedy polityczną odpowiedzialność przed Sejmem.',
  },
  {
    id: 'xii-1-kolegialna-glowa-panstwa',
    sectionId: 'XII',
    lessonId: 'XII-1',
    term: 'kolegialna głowa państwa',
    definition: 'Organ wieloosobowy pełniący funkcję głowy państwa, np. szwajcarska Rada Federalna (7 osób) lub Prezydium Bośni i Hercegowiny (3 osoby); decyzje podejmuje wspólnie.',
  },
  {
    id: 'xii-2-monarchia-konstytucyjna',
    sectionId: 'XII',
    lessonId: 'XII-2',
    term: 'monarchia konstytucyjna',
    definition: 'Ustrój, w którym monarcha działa w ramach konstytucji, ale zachowuje realny wpływ na rząd i parlament, np. w Maroku, Jordanii i Liechtensteinie; bywa nazywana dualistyczną.',
  },
  {
    id: 'xii-2-monarchia-parlamentarna',
    sectionId: 'XII',
    lessonId: 'XII-2',
    term: 'monarchia parlamentarna',
    definition: 'Ustrój, w którym monarcha pełni funkcje reprezentacyjne, a rządzi gabinet odpowiedzialny przed parlamentem; przykładami są Wielka Brytania, Hiszpania i Japonia.',
  },
  {
    id: 'xii-3-system-parlamentarno-gabinetowy',
    sectionId: 'XII',
    lessonId: 'XII-3',
    term: 'system parlamentarno-gabinetowy',
    definition: 'System polityczny oparty na współpracy legislatywy i egzekutywy: rząd wyłania się z większości parlamentarnej i ponosi przed parlamentem odpowiedzialność polityczną, np. w Wielkiej Brytanii.',
  },
  {
    id: 'xii-3-system-kanclerski',
    sectionId: 'XII',
    lessonId: 'XII-3',
    term: 'system kanclerski',
    definition: 'System, w którym silny kanclerz kieruje egzekutywą, a parlament może go obalić tylko konstruktywnym wotum nieufności; wzorem są Niemcy.',
  },
  {
    id: 'xii-3-konstruktywne-wotum-nieufnosci',
    sectionId: 'XII',
    lessonId: 'XII-3',
    term: 'konstruktywne wotum nieufności',
    definition: 'Głosowanie parlamentu, które obala szefa rządu tylko wtedy, gdy jednocześnie wybiera jego następcę; zapobiega destabilizacji władzy, występuje w Niemczech i Polsce.',
  },
  {
    id: 'xii-4-system-prezydencki',
    sectionId: 'XII',
    lessonId: 'XII-4',
    term: 'system prezydencki',
    definition: 'System z silnym prezydentem będącym głową państwa i rządu, wybieranym niezależnie od parlamentu i nieponoszącym przed nim odpowiedzialności politycznej; wzorem są Stany Zjednoczone.',
  },
  {
    id: 'xii-4-system-parlamentarno-prezydencki',
    sectionId: 'XII',
    lessonId: 'XII-4',
    term: 'system parlamentarno-prezydencki',
    definition: 'System łączący silną, bezpośrednio wybieraną głowę państwa z rządem odpowiedzialnym przed parlamentem; klasyczny przykład to V Republika Francuska, elementy występują też w Polsce.',
  },
  {
    id: 'xii-4-koabitacja',
    sectionId: 'XII',
    lessonId: 'XII-4',
    term: 'koabitacja',
    definition: 'Sytuacja we Francji, gdy prezydent i premier pochodzą z przeciwnych obozów politycznych, bo większość parlamentarną ma opozycja; prezydent zachowuje wtedy politykę zagraniczną i obronną.',
  },
  {
    id: 'xii-5-system-parlamentarno-komitetowy',
    sectionId: 'XII',
    lessonId: 'XII-5',
    term: 'system parlamentarno-komitetowy',
    definition: 'System, w którym parlament wybiera egzekutywę na stałą kadencję i nie może jej odwołać; egzekutywa działa kolegialnie, a równowagę zapewnia demokracja bezpośrednia i federalizm, jak w Szwajcarii.',
  },
  {
    id: 'xii-5-system-superprezydencki',
    sectionId: 'XII',
    lessonId: 'XII-5',
    term: 'system superprezydencki',
    definition: 'System, w którym prezydent dominuje nad parlamentem i rządem, a podział władzy jest zachwiany; przykładem jest Federacja Rosyjska z konstytucją z 1993 r.',
  },
  {
    id: 'xii-5-demokracja-bezposrednia',
    sectionId: 'XII',
    lessonId: 'XII-5',
    term: 'demokracja bezpośrednia',
    definition: 'Forma podejmowania decyzji przez obywateli bez pośrednictwa przedstawicieli, np. referendum lub inicjatywa ludowa; w Szwajcarii równoważy parlamentarno-komitetowy układ władz.',
  },
  {
    id: 'xii-6-funkcja-ustrojodawcza',
    sectionId: 'XII',
    lessonId: 'XII-6',
    term: 'funkcja ustrojodawcza legislatywy',
    definition: 'Kompetencja parlamentu do uchwalania i zmiany konstytucji w specjalnym trybie; w Polsce wymaga kwalifikowanej większości Sejmu i Senatu oraz inicjatywy m.in. 1/5 posłów, Senatu lub Prezydenta.',
  },
  {
    id: 'xii-6-funkcja-kontrolna',
    sectionId: 'XII',
    lessonId: 'XII-6',
    term: 'funkcja kontrolna legislatywy',
    definition: 'Nadzór parlamentu nad rządem i administracją publiczną, realizowany m.in. przez wotum nieufności, absolutorium, interpelacje, komisje śledcze i analizę sprawozdań NIK.',
  },
]