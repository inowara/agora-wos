import type { Flashcard, RawLesson } from '../types'

export const section10: RawLesson[] = [
  {
    id: 'X-1',
    sectionId: 'X',
    number: 1,
    title: 'Źródła prawa i dziedzictwo Europy',
    official: 'rozróżnia źródła, z których wywodzą się normy w różnych systemach prawnych (prawo: zwyczajowe, precedensowe, religijne, pozytywne) oraz ich inspiracje pochodzące z kulturowego dziedzictwa Europy (prawo rzymskie, prawo kanoniczne);',
    lead: 'Normy prawne mogą pochodzić z utrwalonego zwyczaju, wyroku sądu, religii albo woli państwa. Europejski porządek prawny wyrósł z połączenia prawa rzymskiego i kanonicznego.',
    content: `
## Czym są źródła prawa?

**Źródła prawa** to czynniki, z których wywodzą się wiążące normy prawne. **Prawo zwyczajowe** powstaje przez długotrwałe, jednolite praktykowanie określonego zachowania połączone z przekonaniem, że jest ono obowiązkiem prawnym (*opinio iuris*). **Prawo precedensowe** tworzy sędzia, którego rozstrzygnięcie w konkretnej sprawie staje się wzorcem dla kolejnych (zasada *stare decisis*); to fundament systemów *common law*, np. w Wielkiej Brytanii i USA. **Prawo religijne** wywodzi normy z wiary i obejmuje np. szariat w państwach muzułmańskich lub prawo kanoniczne Kościoła katolickiego. **Prawo pozytywne** to normy ustanowione lub uznane przez państwo w przewidzianej formie — od konstytucji i ustaw po rozporządzenia.

| Typ | Kto lub co tworzy normy | Przykład |
| --- | --- | --- |
| zwyczajowe | utrwalona praktyka wspólnoty | zwyczaj w prawie międzynarodowym |
| precedensowe | sąd w wyroku | *common law* w USA |
| religijne | wspólnota religijna i jej prawo | szariat, prawo kanoniczne |
| pozytywne | państwo i jego organy | Konstytucja RP, ustawa |

## Dziedzictwo prawa rzymskiego i kanonicznego

**Prawo rzymskie** dało Europie pojęcia osoby prawnej, własności, zobowiązania, umowy, testamentu i służebności oraz zasadę *pacta sunt servanda*. Odkryte na nowo w XI w. w Bolonii, stało się podstawą *ius commune* i wpłynęło na Kodeks Napoleona (1804), BGB (1900) oraz polskie kodeksy cywilne.

**Prawo kanoniczne** ukształtowało zwłaszcza prawo małżeńskie (wola stron, przeszkody małżeńskie), postępowanie sądowe, zasady słuszności i dobrej wiary oraz instytucję notariusza. Jego najważniejszym zbiorem jest *Corpus Iuris Canonici*, a współcześnie Kodeks Prawa Kanonicznego z 1983 r.

> **Na maturze:** Nie myl prawa zwyczajowego z precedensowym: pierwsze tworzy praktyka wspólnoty, drugie — wyrok sądu. W Polsce precedens nie jest formalnym źródłem prawa powszechnie obowiązującego.
`,
    check: {
      question: 'Czym różni się prawo zwyczajowe od prawa precedensowego?',
      answer: 'Prawo zwyczajowe tworzy długotrwała praktyka wspólnoty połączona z przekonaniem o obowiązku prawnym, a prawo precedensowe — wyrok sądu, który wiąże w podobnych sprawach w systemie common law.',
    },
  },
  {
    id: 'X-2',
    sectionId: 'X',
    number: 2,
    title: 'System prawa — zasady i gałęzie',
    official: 'wyjaśnia zasady hierarchiczności, spójności i zupełności w systemie prawnym oraz pojęcie luki prawnej; rozpoznaje rodzaje prawa (międzynarodowe, krajowe, miejscowe, prywatne, publiczne, materialne, formalne, cywilne, karne, administracyjne, pisane, niepisane);',
    lead: 'System prawa to nie zbiór luźnych przepisów, lecz uporządkowana całość. Aby działał, musi być hierarchiczny, spójny i zupełny — choć w praktyce pojawiają się w nim luki.',
    content: `
## Trzy zasady systemu prawa

**System prawa** to uporządkowany zbiór norm obowiązujących w danym państwie. **Hierarchiczność** oznacza, że Konstytucja jest najwyższym prawem RP, a akty niższego rzędu nie mogą być z nią sprzeczne. Ratyfikowane umowy międzynarodowe (za zgodą wyrażoną w ustawie) mają pierwszeństwo przed ustawą w razie kolizji, niżej stoją rozporządzenia, a na końcu akty prawa miejscowego (*lex superior derogat legi inferiori*).

**Spójność** to wymóg, by normy tworzyły niesprzeczny system. Kolizje rozwiązują reguły: *lex superior*, *lex specialis* (prawo szczególne przed ogólnym) i *lex posterior* (prawo późniejsze przed wcześniejszym). **Zupełność** oznacza zdolność systemu do rozstrzygnięcia każdej sprawy; sąd nie może odmówić wydania wyroku tylko dlatego, że przepis jest niejasny.

**Luka prawna** to brak normy prawnej dla konkretnego stanu faktycznego, którego nie da się usunąć wykładnią. W prawie cywilnym lukę wypełnia się analogią z ustawy lub analogią z prawa, a w prawie karnym nie wolno jej stosować na niekorzyść oskarżonego (*nullum crimen sine lege*).

## Rodzaje prawa

| Kryterium | Rodzaje |
| --- | --- |
| zasięg | międzynarodowe, krajowe, miejscowe |
| chroniony interes | prywatne (równość stron, autonomia woli), publiczne (interes wspólny, podporządkowanie) |
| treść normy | materialne (prawa i obowiązki), formalne (tryb postępowania) |
| dziedzina | cywilne, karne, administracyjne, konstytucyjne, pracy |
| forma zapisu | pisane, niepisane (zwyczaj, precedens) |

> **Zapamiętaj:** Luka prawna to brak normy, a nie jej niejasność — ta wymaga wykładni. W prawie karnym zakaz analogii na niekorzyść oskarżonego chroni zasadę *nullum crimen sine lege*.
`,
    check: {
      question: 'Czym jest luka prawna i jak można ją wypełnić w prawie cywilnym?',
      answer: 'Luka prawna to brak normy dla danego stanu faktycznego, którego nie usuwa wykładnia. W prawie cywilnym wypełnia się ją przez analogię z ustawy lub analogię z prawa, a w prawie karnym analogia na niekorzyść oskarżonego jest zakazana.',
    },
  },
  {
    id: 'X-3',
    sectionId: 'X',
    number: 3,
    title: 'Prawa człowieka i cywilizacja zachodnia',
    official: 'wyjaśnia pojęcie praw człowieka oraz ich związek z dziedzictwem cywilizacji zachodniej;',
    lead: 'Prawa człowieka nie są wymysłem współczesnych organizacji międzynarodowych. Ich korzenie sięgają filozofii greckiej, prawa rzymskiego, chrześcijaństwa i oświecenia.',
    content: `
## Pojęcie praw człowieka

**Prawa człowieka** to przysługujące każdemu człowiekowi od chwili urodzenia, niezależnie od państwa, płci, rasy, religii czy statusu, prawa o charakterze **przyrodzonym, powszechnym, niezbywalnym i nienaruszalnym**. Ich źródłem jest **godność osoby ludzkiej** (art. 30 Konstytucji RP). Państwo nie „nadaje” tych praw — ma je uznać i chronić, a ich ograniczanie jest wyjątkiem wymagającym wyraźnej podstawy i proporcjonalności.

## Korzenie cywilizacji zachodniej

Idea wywodzi się z kilku nurtów. Filozofia grecka, zwłaszcza **stoicy**, głosiła prawo naturalne dostępne rozumowi; **Antygona** Sofoklesa przeciwstawiła niepisane prawa boskie rozkazowi władcy. **Prawo rzymskie** rozwinęło *ius gentium* i *ius naturale*. **Chrześcijaństwo** nadało każdemu człowiekowi godność osoby stworzonej na obraz Boży (*imago Dei*), a **Tomasz z Akwinu** połączył prawo naturalne z rozumem. **Oświecenie** przyniosło koncepcję umowy społecznej (**Hobbes, Locke, Rousseau**) i praw jednostki wobec władzy: Locke wymieniał życie, wolność i własność. Do fundamentów należą też **Magna Carta (1215)**, angielska **Bill of Rights (1689)**, **Deklaracja Niepodległości USA (1776)** i **Deklaracja Praw Człowieka i Obywatela (Francja, 1789)**. Po II wojnie światowej prawa człowieka stały się przedmiotem prawa międzynarodowego.

> **Uwaga:** Uniwersalność praw człowieka bywa krytykowana przez zwolenników relatywizmu kulturowego, którzy twierdzą, że odzwierciedlają one zachodnią wizję jednostki. We współczesnym prawie międzynarodowym przeważa jednak zasada ich powszechności i niepodzielności.
`,
    check: {
      question: 'Wskaż dwa źródła kulturowe idei praw człowieka w cywilizacji zachodniej.',
      answer: 'Np. filozofię grecką i prawo naturalne (stoicy, Tomasz z Akwinu) oraz oświeceniowe koncepcje praw jednostki i umowy społecznej (Locke, Rousseau), a także tradycję chrześcijańską i prawo rzymskie.',
    },
  },
  {
    id: 'X-4',
    sectionId: 'X',
    number: 4,
    title: 'Generacje praw człowieka i dokumenty',
    official: 'rozróżnia generacje praw człowieka, stosując pojęcia praw negatywnych i pozytywnych oraz wskazując na inny stopień ich ochrony; wymienia główne dokumenty dotyczące praw człowieka (z uwzględnieniem prawa krajowego i międzynarodowego, w tym tworzonego w ramach ONZ);',
    lead: 'Prawa człowieka dzieli się na trzy generacje. Różnią się one nie tylko tematyką, lecz także tym, czego wymagają od państwa i jak skutecznie można się ich dochodzić przed sądem.',
    content: `
## Trzy generacje praw

| Generacja | Prawa | Charakter | Ochrona |
| --- | --- | --- | --- |
| I — wolnościowe | obywatelskie i polityczne (życie, wolność słowa, zgromadzeń, wybory) | **negatywne**: państwo ma się powstrzymać | najsilniejsza, roszczenia sądowe, zakaz zawieszania praw absolutnych |
| II — równościowe | socjalne, gospodarcze, kulturalne (praca, nauka, zdrowie, zabezpieczenie) | **pozytywne**: państwo ma świadczyć | słabsza, realizacja „stopniowo, stosownie do możliwości” (art. 2 MPGSKiK) |
| III — solidarne | pokój, rozwój, środowisko, samostanowienie | kolektywne, często przyszłe | najsłabsza, głównie *soft law* i programy polityczne |

Podział wprowadził **Karel Vasak** (1977). Prawa negatywne wymagają powstrzymania się władzy, pozytywne — aktywnego działania i wydatków. Generacje nie tworzą ścisłej hierarchii: współcześnie podkreśla się ich **niepodzielność i współzależność** (Deklaracja wiedeńska 1993).

## Dokumenty praw człowieka

- **ONZ:** Karta Narodów Zjednoczonych (1945), **Powszechna Deklaracja Praw Człowieka** (10 grudnia 1948, rezolucja Zgromadzenia Ogólnego — niewiążąca prawnie, ale stanowiąca fundament zwyczaju i katalogu praw), **Międzynarodowy Pakt Praw Obywatelskich i Politycznych** oraz **Międzynarodowy Pakt Praw Gospodarczych, Społecznych i Kulturalnych** (przyjęte 16 grudnia 1966, weszły w życie w 1976 r.), a także konwencje szczegółowe: w sprawie likwidacji dyskryminacji rasowej (1965), kobiet (1979), zakaz tortur (1984), praw dziecka (1989), praw osób z niepełnosprawnościami (2006).
- **Rada Europy:** europejska Konwencja o ochronie praw człowieka i podstawowych wolności (Rzym, 1950) i **Europejski Trybunał Praw Człowieka** w Strasburgu, który rozpatruje skargi indywidualne po wyczerpaniu drogi krajowej.
- **Unia Europejska:** **Karta Praw Podstawowych UE** proklamowana w 2000 r., prawnie wiążąca od wejścia w życie traktatu lizbońskiego (1 grudnia 2009); stosuje się ją, gdy państwa wykonują prawo UE.
- **Polska:** Konstytucja RP z 2 kwietnia 1997 r., zwłaszcza rozdział II (art. 30–86), oraz Rzecznik Praw Obywatelskich.

> **Zapamiętaj:** Deklaracja z 1948 r. nie jest traktatem i sama nie tworzyła obowiązków prawnych; wiążące są m.in. pakty z 1966 r. Karta UE wiąże państwa tylko w zakresie stosowania prawa unijnego.
`,
    check: {
      question: 'Czym różnią się prawa negatywne od pozytywnych i które z nich są lepiej chronione?',
      answer: 'Prawa negatywne wymagają powstrzymania się państwa (np. wolność słowa), a pozytywne — aktywnego świadczenia (np. prawo do nauki). Lepiej chronione są prawa negatywne, bo można ich dochodzić przed sądem od razu, podczas gdy prawa socjalne realizuje się stopniowo.',
    },
  },
  {
    id: 'X-5',
    sectionId: 'X',
    number: 5,
    title: 'Wolność człowieka — urzeczywistnienie i granice',
    official: 'przedstawia kwestie urzeczywistnienia wybranej wolności człowieka i stopnia jej ograniczenia związanego z prawami innych osób lub porządkiem publicznym.',
    lead: 'Wolność słowa jest warunkiem demokracji, ale nie jest nieograniczona. Na maturze trzeba pokazać zarówno sposoby jej urzeczywistniania, jak i granice wyznaczane przez prawa innych oraz porządek publiczny.',
    content: `
## Wolność słowa jako wolność urzeczywistniana

Jako przykład wybierzmy **wolność wypowiedzi** (art. 54 Konstytucji RP, art. 10 EKPCz). Urzeczywistnia się ona w debacie publicznej, działalności mediów, nauce, sztuce, dostępie do informacji publicznej (art. 61 Konstytucji) oraz w krytyce władzy. Wymaga nie tylko biernego powstrzymania cenzury, lecz także pluralizmu mediów, edukacji obywatelskiej i otwartego dostępu do forum publicznego, w tym internetu.

## Granice wolności słowa

Wolność nie jest absolutna. Zgodnie z art. 31 ust. 3 Konstytucji ograniczenia mogą być wprowadzone **wyłącznie ustawą** i tylko wtedy, gdy są konieczne w demokratycznym państwie dla bezpieczeństwa państwa, porządku publicznego, zdrowia, moralności publicznej, ochrony wolności i praw innych osób. Ograniczenia muszą być proporcjonalne i nie mogą naruszać istoty wolności.

W polskim prawie granice wyznaczają m.in.:

- zakaz zniesławienia i znieważenia (art. 212, 216 i 226 k.k.);
- zakaz mowy nienawiści i nawoływania do nienawiści (art. 256 i 257 k.k.);
- ochrona dobrych obyczajów, praw autorskich, danych osobowych i tajemnic ustawowo chronionych;
- **cenzura prewencyjna** środków społecznego przekazu jest zakazana (art. 54 ust. 2), dopuszczalna jest kontrola następcza.

## Test proporcjonalności

Europejski Trybunał Praw Człowieka bada, czy ograniczenie było przewidziane ustawą, służyło ważnemu celowi i było konieczne w demokratycznym społeczeństwie. Przykład: zakaz nawoływania do nienawiści chroni prawa innych osób, ale krytyka rządu czy satyra polityczna nie mogą być zakazane tylko dlatego, że kogoś obrażają.

> **Na maturze:** Pokaż dwie strony: wolność słowa jest warunkiem demokracji, ale chronić trzeba też godność, dobre imię, bezpieczeństwo i porządek publiczny. Nie pisz, że wolność słowa „nie ma żadnych granic”.
`,
    check: {
      question: 'Jakie przesłanki pozwalają ograniczyć wolność słowa w Konstytucji RP?',
      answer: 'Tylko ustawa, gdy ograniczenie jest konieczne w demokratycznym państwie dla bezpieczeństwa państwa, porządku publicznego, zdrowia, moralności publicznej lub ochrony wolności i praw innych osób, przy zachowaniu proporcjonalności.',
    },
  },
]

export const cards10: Flashcard[] = [
  {
    id: 'x-1-prawo-zwyczajowe',
    sectionId: 'X',
    lessonId: 'X-1',
    term: 'prawo zwyczajowe',
    definition: 'Normy prawne powstające przez długotrwałe i jednolite praktykowanie określonego zachowania połączone z przekonaniem, że jest ono prawnie obowiązkowe.',
  },
  {
    id: 'x-1-prawo-precedensowe',
    sectionId: 'X',
    lessonId: 'X-1',
    term: 'prawo precedensowe',
    definition: 'System, w którym rozstrzygnięcie sądu w konkretnej sprawie staje się wiążącym wzorcem dla przyszłych orzeczeń; fundament common law i zasady stare decisis.',
  },
  {
    id: 'x-1-prawo-kanoniczne',
    sectionId: 'X',
    lessonId: 'X-1',
    term: 'prawo kanoniczne',
    definition: 'Prawo Kościoła katolickiego regulujące jego ustrój, sakramenty i postępowanie; wpłynęło na europejskie prawo małżeńskie, procesowe i zasady słuszności.',
  },
  {
    id: 'x-2-hierarchicznosc-prawa',
    sectionId: 'X',
    lessonId: 'X-2',
    term: 'hierarchiczność prawa',
    definition: 'Ułożenie norm według ich mocy prawnej: akt niższego rzędu nie może być sprzeczny z aktem wyższego rzędu, a kolizję rozstrzyga zasada lex superior.',
  },
  {
    id: 'x-2-luka-prawna',
    sectionId: 'X',
    lessonId: 'X-2',
    term: 'luka prawna',
    definition: 'Brak normy prawnej regulującej konkretny stan faktyczny, którego nie można usunąć przez wykładnię; w prawie cywilnym wypełnia się ją analogią, w karnym jest to zakazane.',
  },
  {
    id: 'x-2-prawo-materialne-i-formalne',
    sectionId: 'X',
    lessonId: 'X-2',
    term: 'prawo materialne i formalne',
    definition: 'Prawo materialne określa prawa i obowiązki podmiotów, a prawo formalne (proceduralne) reguluje tryb postępowania przed organami, np. kodeks postępowania karnego.',
  },
  {
    id: 'x-3-prawa-czlowieka',
    sectionId: 'X',
    lessonId: 'X-3',
    term: 'prawa człowieka',
    definition: 'Przyrodzone, powszechne, niezbywalne i nienaruszalne prawa przysługujące każdemu człowiekowi niezależnie od państwa; ich źródłem jest godność osoby ludzkiej.',
  },
  {
    id: 'x-3-godnosc-osoby-ludzkiej',
    sectionId: 'X',
    lessonId: 'X-3',
    term: 'godność osoby ludzkiej',
    definition: 'Wrodzona i niezbywalna wartość każdego człowieka, będąca źródłem jego praw i wolności; Konstytucja RP chroni ją w art. 30 jako nienaruszalną.',
  },
  {
    id: 'x-3-prawo-naturalne',
    sectionId: 'X',
    lessonId: 'X-3',
    term: 'prawo naturalne',
    definition: 'Ponadustawowy zespół norm wynikających z natury człowieka i rozumu, niezależny od woli prawodawcy; rozwijany przez stoików, Tomasza z Akwinu i teorie umowy społecznej.',
  },
  {
    id: 'x-4-prawa-negatywne-i-pozytywne',
    sectionId: 'X',
    lessonId: 'X-4',
    term: 'prawa negatywne i pozytywne',
    definition: 'Prawa negatywne wymagają powstrzymania się państwa (np. wolność słowa), a pozytywne — aktywnego działania i świadczeń (np. prawo do nauki); różnią się stopniem ochrony.',
  },
  {
    id: 'x-4-powszechna-deklaracja-praw-czlowieka',
    sectionId: 'X',
    lessonId: 'X-4',
    term: 'Powszechna Deklaracja Praw Człowieka',
    definition: 'Rezolucja Zgromadzenia Ogólnego ONZ z 10 grudnia 1948 r. ogłaszająca katalog praw człowieka; nie jest traktatem, ale stanowi fundament międzynarodowego prawa praw człowieka.',
  },
  {
    id: 'x-4-etpcz',
    sectionId: 'X',
    lessonId: 'X-4',
    term: 'Europejski Trybunał Praw Człowieka',
    definition: 'Międzynarodowy sąd Rady Europy w Strasburgu, rozpatrujący skargi indywidualne na naruszenie europejskiej Konwencji o ochronie praw człowieka po wyczerpaniu drogi krajowej.',
  },
  {
    id: 'x-4-karta-praw-podstawowych-ue',
    sectionId: 'X',
    lessonId: 'X-4',
    term: 'Karta Praw Podstawowych UE',
    definition: 'Unijny katalog praw człowieka proklamowany w 2000 r., wiążący prawnie od wejścia w życie traktatu lizbońskiego w 2009 r.; stosuje się ją przy wykonywaniu prawa UE.',
  },
  {
    id: 'x-5-wolnosc-slowia',
    sectionId: 'X',
    lessonId: 'X-5',
    term: 'wolność słowa',
    definition: 'Wolność wyrażania poglądów, pozyskiwania i rozpowszechniania informacji (art. 54 Konstytucji RP); nie jest absolutna i może być ograniczana ustawą ze względu na prawa innych i porządek publiczny.',
  },
  {
    id: 'x-5-proporcjonalnosc',
    sectionId: 'X',
    lessonId: 'X-5',
    term: 'zasada proporcjonalności',
    definition: 'Wymóg, by ograniczenie wolności było konieczne, przydatne i możliwie najmniej uciążliwe dla osiągnięcia celu; jego ciężar nie może przekraczać korzyści społecznych (art. 31 ust. 3 Konstytucji).',
  },
  {
    id: 'x-5-cenzura-prewencyjna',
    sectionId: 'X',
    lessonId: 'X-5',
    term: 'cenzura prewencyjna',
    definition: 'Uprzednia kontrola treści przed jej rozpowszechnieniem; Konstytucja RP zakazuje jej wobec środków społecznego przekazu (art. 54 ust. 2), dopuszczając kontrolę następczą.',
  },
]