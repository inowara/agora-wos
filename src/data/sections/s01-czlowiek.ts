import type { RawLesson } from '../types'

export const section1: RawLesson[] = [
  {
    id: 'I-1',
    sectionId: 'I',
    number: 1,
    title: 'Główne filozoficzne koncepcje człowieka',
    official: 'przedstawia główne filozoficzne koncepcje człowieka;',
    lead: 'Spór o to, kim jest człowiek, nie jest abstrakcją — każda wizja społeczeństwa, prawa i polityki zakłada jakąś odpowiedź na to pytanie.',
    content: `
## Od mitu do filozofii

Pierwsze wyjaśnienia miejsca człowieka w świecie miały charakter **mityczny i religijny**. Filozofia grecka zamieniła je w pytania o naturę, rozum i cele ludzkiego życia. **Sofista Protagoras** głosił, że „człowiek jest miarą wszechrzeczy”, czyli prawda i wartości zależą od ludzkiego punktu widzenia. **Sokrates** szukał prawdy obiektywnej i twierdził, że cnota wynika z wiedzy, a drogą do niej jest poznanie samego siebie.

**Platon** widział w człowieku duszę rozumną, tymczasowo uwięzioną w ciele; prawdziwy świat to świat idei, a najwyższą z nich jest idea dobra. **Arystoteles** odrzucił radykalny dualizm: dusza i ciało tworzą jedność, a człowiek jest **istotą polityczną** (*zoon politikon*), która realizuje się we wspólnocie.

## Teocentryzm i nowożytny zwrot ku podmiotowi

W średniowieczu dominowała wizja **teocentryczna**: człowiek jest stworzony na obraz i podobieństwo Boga, obdarzony wolną wolą i sumieniem. **Św. Augustyn** podkreślał rolę woli, grzechu i łaski, a **św. Tomasz z Akwinu** połączył wiarę z rozumem, czerpiąc z Arystotelesa.

Nowożytność zwróciła się ku ludzkiemu poznaniu i wolności. **Kartezjusz** postawił akt myślenia ponad wszystko („myślę, więc jestem”) i oddzielił duszę od ciała. **Blaise Pascal** nazwał człowieka „trzciną myślącą” — kruchą biologicznie, ale wielką przez świadomość. **John Locke** porównał umysł do niezapisanej tablicy, na której doświadczenie zapisuje wiedzę.

## Człowiek jako istota wolna, biologiczna i społeczna

| Nurty | Kluczowa teza | Przedstawiciele |
| --- | --- | --- |
| Racjonalizm | rozum jest głównym źródłem poznania i miarą człowieczeństwa | Kartezjusz, Kant |
| Empiryzm | człowiek poznaje przez doświadczenie i zmysły | Locke, Hume |
| Naturalizm i ewolucjonizm | człowiek jest częścią przyrody i efektem ewolucji | Darwin, Dewey |
| Egzystencjalizm | człowiek najpierw istnieje, a dopiero potem wybiera, kim się staje | Sartre, Heidegger |
| Personalizm | osoba ma niezbywalną godność i realizuje się w relacjach | Mounier, Karol Wojtyła |

**Immanuel Kant** ujął człowieka jako istotę autonomiczną, która kieruje się rozumem i traktuje drugiego człowieka jako cel, a nie środek. **Egzystencjaliści** podkreślali, że człowiek jest „skazany na wolność” i sam nadaje sens swojemu życiu. **Behavioryzm** i **strukturalizm** zwracały uwagę na to, jak środowisko i struktury społeczne kształtują zachowanie.

> **Zapamiętaj:** Człowiek jest zarazem istotą biologiczną, rozumną, społeczną, wolną i moralną. Koncepcje filozoficzne różnią się tym, któremu z tych wymiarów nadają pierwszeństwo.
`,
    check: {
      question: 'Czym różni się platońska wizja człowieka od arystotelesowskiej?',
      answer: 'Platon akcentuje dualizm duszy i ciała oraz świat idei; Arystoteles traktuje duszę i ciało jako jedność, a człowieka jako istotę polityczną realizującą się w polis.',
    },
  },
  {
    id: 'I-2',
    sectionId: 'I',
    number: 2,
    title: 'Obszary filozoficznej refleksji o człowieku',
    official: 'odróżnia podstawowe obszary filozoficznej refleksji o człowieku;',
    lead: 'Filozofia nie mówi o człowieku jednym głosem. Poszczególne jej działy zadają odmienne pytania, choć ich odpowiedzi wzajemnie się przenikają.',
    content: `
## Filozofia a nauki szczegółowe

**Antropologia filozoficzna** pyta o istotę człowieka jako taką: czym jest osoba, czy ma wolną wolę, czy jest z natury dobra czy zła. **Psychologia** bada procesy psychiczne, **socjologia** — zbiorowe zachowania i struktury, **biologia** — organizm i ewolucję, a **teologia** — relację człowieka do Boga. Filozofia nie zastępuje tych nauk: stawia pytania o ich założenia i sens.

## Podstawowe obszary

| Obszar | Główne pytanie | Przykład zagadnienia |
| --- | --- | --- |
| Metafizyka i ontologia | Co istnieje i czym jest byt? | Czy dusza jest nieśmiertelna? Czy wolna wola jest realna? |
| Epistemologia | Skąd wiemy i czym jest prawda? | Czy poznanie zmysłowe jest pewne? |
| Etyka | Co należy czynić? | Czym jest sumienie, cnota, odpowiedzialność? |
| Antropologia filozoficzna | Kim jest człowiek? | Czy człowiek jest z natury społeczny? |
| Filozofia polityki | Jaki porządek jest sprawiedliwy? | Dlaczego ludzie tworzą państwo? |
| Filozofia religii | Czym jest religia i Bóg? | Czy wiara i rozum mogą się pogodzić? |
| Aksjologia | Czym są wartości? | Czy dobro jest obiektywne? |
| Estetyka | Czym jest piękno i sztuka? | Czy sztuka powinna spełniać normy moralne? |
| Logika | Kiedy rozumowanie jest poprawne? | Jak odróżnić wnioskowanie dedukcyjne od indukcyjnego? |

## Jak czytać tekst filozoficzny na maturze

Najpierw nazwij **problem**, a dopiero potem szukaj stanowiska autora. Jeśli tekst dotyczy obowiązku wobec wspólnoty, poruszasz się w etyce i filozofii polityki. Jeśli autor pyta, czy człowiek może być całkowicie wolny, wchodzisz w metafizykę i antropologię. Uważaj na pokusę etykietowania: ten sam Autor może łączyć kilka tradycji.

> **Na maturze:** Zadanie może prosić o wskazanie dziedziny filozofii, do której należy podany pogląd. Kluczowe jest pytanie, na które ten pogląd odpowiada — nie nazwisko autora.
`,
    check: {
      question: 'Do jakiego obszaru filozofii należy pytanie: „Czy człowiek ma wolną wolę?”',
      answer: 'Do metafizyki i antropologii filozoficznej (w aspekcie wolności woli), z konsekwencjami dla etyki i odpowiedzialności.',
    },
  },
  {
    id: 'I-3',
    sectionId: 'I',
    number: 3,
    title: 'Społeczna natura człowieka',
    official: 'charakteryzuje, na czym polega pojęcie społecznej natury człowieka obecne w kulturze europejskiej od grecko-rzymskiej starożytności;',
    lead: 'Europejska myśl o człowieku od starożytności powtarza jedno przekonanie: jednostka staje się w pełni człowiekiem wśród innych ludzi.',
    content: `
## Korzenie grecko-rzymskie

**Arystoteles** sformułował najsłynniejszą tezę: człowiek jest **istotą polityczną** (*zoon politikon*). Polis nie jest tylko miejscem zamieszkania — to przestrzeń, w której człowiek może rozwijać rozum, cnoty i poczucie sprawiedliwości. Kto żyje poza wspólnotą, jest albo „bestią, albo bogiem”. **Stoicy** głosili kosmopolityzm: wszyscy rozumni ludzie tworzą jedną wspólnotę opartą na prawie naturalnym. **Cyceron** opisywał państwo jako wspólnotę prawa i wspólnego pożytku (*res publica*).

## Chrześcijaństwo i nowożytność

Chrześcijaństwo wzmocniło wymiar osobowy i wspólnotowy: człowiek jest stworzony do relacji, a przykazanie miłości bliźniego nadaje obowiązkom wobec innych wymiar moralny. **Tomasz z Akwinu** połączył tę wizję z arystotelesowską ideą istoty społecznej i politycznej.

Nowożytne teorie **umowy społecznej** nie przekreślają społecznej natury człowieka, lecz inaczej ją wyjaśniają. **Hobbes** uważa, że ludzie tworzą państwo, by wyjść z wojny wszystkich ze wszystkimi; **Locke** — by chronić wolność i własność; **Rousseau** — by podporządkować się woli powszechnej i odzyskać wolność moralną.

## Co potwierdza nauka?

- **Język** istnieje tylko społecznie — dziecko uczy się go od innych ludzi.
- **Tożsamość** kształtuje się w relacjach; socjolog George H. Mead opisał „jaźń odzwierciedloną”, która powstaje w kontakcie z innymi.
- **Socjalizacja** przekazuje normy, wartości i role społeczne.
- **Izolacja** od wspólnoty utrudnia rozwój emocjonalny i poznawczy — człowiek nie jest samowystarczalną jednostką.

> **Zapamiętaj:** *Zoon politikon* — człowiek jest z natury istotą społeczną i polityczną. Państwo i wspólnota nie są wyłącznie sztucznym dodatkiem do jednostki, lecz warunkiem jej pełnego rozwoju.
`,
    check: {
      question: 'Jak teorie umowy społecznej łączą się z tezą o społecznej naturze człowieka?',
      answer: 'Wyjaśniają społeczeństwo jako wynik świadomej umowy, ale nie negują, że ludzie potrzebują wspólnoty — wskazują raczej na jej cel: bezpieczeństwo, ochronę wolności i własności albo wolność moralną.',
    },
  },
  {
    id: 'I-4',
    sectionId: 'I',
    number: 4,
    title: 'Pojęcie osoby i jego tło kulturowe',
    official: 'definiuje pojęcie osoby i wskazuje na jego kulturowe, filozoficzne, psychologiczne i religijne tło (wpływ chrześcijaństwa).',
    lead: '„Osoba” to więcej niż „jednostka”. To pojęcie z bogatą historią filozoficzną, religijną i prawną, które dziś stanowi fundament godności człowieka.',
    content: `
## Od maski do osoby

Łacińskie *persona* oznaczało pierwotnie maskę teatralną i rolę odgrywaną przez aktora. W filozofii chrześcijańskiej nabrało nowego znaczenia: **Boecjusz** zdefiniował osobę jako „indywidualną substancję rozumnej natury”. Osoba to więc nie tylko egzemplarz gatunku ludzkiego, lecz byt obdarzony rozumem, wolą i zdolnością do relacji.

## Cztery wymiary pojęcia osoby

| Wymiar | Co wnosi | Przykład |
| --- | --- | --- |
| Filozoficzny | rozumność, wolność, samoświadomość, godność | Kant: osoba jest celem samym w sobie, nie środkiem |
| Religijny | człowiek jako obraz Boga, obdarzony sumieniem i wolną wolą | chrześcijaństwo, judaizm, islam |
| Psychologiczny | osobowość, tożsamość, temperament, poczucie własnego „ja” | teoria tożsamości Erika Eriksona |
| Kulturowo-prawny | niezbywalna godność i równość wszystkich ludzi | art. 30 Konstytucji RP, Powszechna Deklaracja Praw Człowieka |

**Personalizm** (m.in. Emmanuel Mounier, Karol Wojtyła) stawia osobę w centrum: człowiek realizuje się przez wolny czyn, odpowiedzialność i miłość, a nie wyłącznie przez produkcję czy użyteczność. **Kant** oddzielił godność od ceny: rzeczy mają cenę, osoby mają godność, której nie można zamienić na korzyść.

## Dlaczego to ważne dla prawa?

Jeżeli każda osoba ma przyrodzoną i niezbywalną godność, to państwo nie „nadaje” człowiekowi człowieczeństwa — ma je chronić. Z tego założenia wyrastają prawa człowieka, zakaz tortur, równość wobec prawa i wolność sumienia. W psychologii z kolei „osoba” to konkretny człowiek ze swoją biografią i tożsamością, a „osobowość” to względnie trwały wzorzec myślenia, emocji i zachowania.

> **Definicja:** Osoba to istota rozumna, wolna i moralnie odpowiedzialna, której przysługuje niezbywalna godność — nie może być traktowana wyłącznie jako narzędzie do osiągania cudzych celów.
`,
    check: {
      question: 'Co oznacza Kanta teza, że człowiek jest celem samym w sobie?',
      answer: 'Że nie wolno traktować drugiego człowieka wyłącznie jako środka do realizacji własnych celów; każda osoba ma godność i zasługuje na szacunek ze względu na samo człowieczeństwo.',
    },
  },
]
