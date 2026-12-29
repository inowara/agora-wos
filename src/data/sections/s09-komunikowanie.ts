import type { Flashcard, RawLesson } from '../types'

export const section9: RawLesson[] = [
  {
    id: 'IX-1',
    sectionId: 'IX',
    number: 1,
    title: 'Komunikacja społeczna',
    official: 'wyjaśnia, na czym polega komunikacja społeczna;',
    lead: 'Komunikacja to nie samo „wysyłanie informacji”, lecz wspólne budowanie znaczeń. Modele komunikacji wskazują, gdzie rodzą się szumy, manipulacja i nieporozumienia.',
    content: `
## Proces komunikowania

**Komunikacja społeczna** to proces wymiany informacji, znaczeń i emocji między ludźmi, w którym nadawca koduje komunikat, przekazuje go kanałem, a odbiorca go dekoduje i reaguje. Klasyczny model **Shannona i Weavera** (1949) porządkuje elementy: nadawca → kodowanie → komunikat → kanał → szum → odbiorca → dekodowanie → sprzężenie zwrotne. **Harold Lasswell** (1948) ujął to pytaniami: kto mówi, co, jakim kanałem, do kogo i z jakim skutkiem? **Roman Jakobson** wyróżnił funkcje komunikatu: informacyjną, ekspresyjną, impresywną, poetycką, fatyczną i metajęzykową.

## Poziomy i formy

Wyróżnia się komunikację **interpersonalną** (twarzą w twarz), **grupową**, **publiczną**, **masową** i **sieciową** oraz **werbalną** i **niewerbalną** (mimika, gesty, postawa, dystans — proksemika Edwarda Halla). Komunikacja pełni funkcje: informacyjną, perswazyjną, integracyjną, kulturalną i rozrywkową.

## Bariery i komunikacja polityczna

Efektywne porozumienie utrudniają: **szum** (techniczny i semantyczny), **przeciążenie informacyjne**, stereotypy, różnice językowe, brak zaufania, cenzura i celowa dezinformacja. W polityce komunikacja przybiera postać **komunikowania politycznego** — wymiany komunikatów między politykami, mediami i obywatelami; służą jej m.in. **ustawianie agendy** (o czym myślimy) i **framing** (jak o tym myślimy).

> **Zapamiętaj:** Komunikacja to proces dwustronny — bez sprzężenia zwrotnego i kontekstu nie ma porozumienia, jest tylko nadawanie.
`,
    check: {
      question: 'Jakie elementy obejmuje klasyczny model komunikacji Shannona i Weavera?',
      answer: 'Nadawcę, kodowanie, komunikat, kanał, szum, odbiorcę, dekodowanie oraz sprzężenie zwrotne; skuteczność przekazu zależy od tego, czy komunikat nie został zniekształcony przez szum.',
    },
  },
  {
    id: 'IX-2',
    sectionId: 'IX',
    number: 2,
    title: 'Media i cyfrowa rewolucja',
    official: 'charakteryzuje rolę mediów i zmiany zachodzące we współczesnym krajobrazie medialnym (rola Internetu oraz cyfryzacji);',
    lead: 'Media od wieków kształtują opinię publiczną, ale internet wywrócił model „jeden nadawca — wielu odbiorców”. Dziś każdy jest potencjalnym nadawcą, a o tym, co widzimy, decydują algorytmy.',
    content: `
## Media masowe i ich funkcje

**Media masowe** to środki komunikowania docierające do masowego odbiorcy: prasa, radio, telewizja i internet. Ich funkcje to informowanie, opiniotwórstwo, kontrola władzy („**czwarta władza**”), edukacja, rozrywka i integracja. W Polsce działają media **publiczne** (TVP, Polskie Radio — nadzorowane przez KRRiT i Radę Mediów Narodowych) oraz **prywatne** i komercyjne.

## Cyfrowa rewolucja

Internet i cyfryzacja zmieniły komunikowanie w kilku wymiarach:

- **konwergencja** — prasa, radio, telewizja i internet łączą się w jednym urządzeniu;
- **interaktywność** — odbiorca komentuje, udostępnia i współtworzy treści (dziennikarstwo obywatelskie);
- **natychmiastowość** i globalny zasięg — informacja obiega świat w sekundy;
- **algorytmy** — o kolejności treści decydują rekomendacje platform, a nie redaktorzy;
- **demokratyzacja i chaos** — każdy może publikować, co osłabia rolę dotychczasowych „strażników informacji”.

## Ciemna strona i regulacje

Skutki uboczne to **bańki filtrujące** (filter bubbles — Eli Pariser, 2011), **komory echowe**, **fake newsy**, **deepfake**, **dezinformacja**, **postprawda** i polaryzacja. Unia Europejska odpowiada regulacjami: **Akt o usługach cyfrowych (DSA)** od 2024 r. nakłada na platformy obowiązki usuwania nielegalnych treści i przejrzystości, a **Akt o wolności mediów (EMFA)** od 2025 r. ma chronić niezależność redakcji.

> **Na maturze:** „Czwarta władza” to funkcja kontrolna mediów wobec władz — nie myl jej z dosłownym podziałem władz w Konstytucji.
`,
    check: {
      question: 'Czym są bańki filtrujące i komory echowe?',
      answer: 'Bańki filtrujące to efekt algorytmów, które pokazują użytkownikowi głównie treści zgodne z jego wcześniejszymi wyborami; komory echowe to środowiska, w których powtarzane są te same poglądy, co utrudnia konfrontację z odmiennymi informacjami.',
    },
  },
  {
    id: 'IX-3',
    sectionId: 'IX',
    number: 3,
    title: 'Socjotechnika, propaganda, marketing polityczny',
    official: 'wyjaśnia pojęcia socjotechniki, propagandy i marketingu politycznego; wskazuje różnice między tymi pojęciami;',
    lead: 'Trzy pojęcia często używa się zamiennie, a oznaczają różne rzeczy: socjotechnika to ogólna wiedza o wpływaniu na ludzi, propaganda — o narzucaniu światopoglądu, marketing polityczny — o wygrywaniu wyborów.',
    content: `
## Socjotechnika

**Socjotechnika** to wiedza i techniki wywierania wpływu na postawy, emocje i zachowania ludzi oraz grup. Socjotechnika „cząstkowa” (Karl Popper) oznacza stopniowe, kontrolowane reformy; potocznie termin kojarzy się z **manipulacją** — ukrytym oddziaływaniem wykorzystującym słabości odbiorcy. Do jej narzędzi należą: perswazja, framing, dowodzenie społeczne, reguła wzajemności, autorytet, niedostępność (Robert Cialdini) oraz czarny PR i sztuczne ruchy społeczne (astroturfing).

## Propaganda

**Propaganda** to systematyczne, celowe rozpowszechnianie treści — prawdziwych, półprawdziwych lub fałszywych — by ukształtować pożądane postawy i lojalność. Bywa **biała** (jawny nadawca), **szara** (nieokreślony) i **czarna** (ukryty, fałszywy nadawca). Jej klasyczne techniki to nazywanie, świetlane ogólniki, transfer, świadectwo, „zwykli ludzie”, dobieranie faktów i „wóz z orkiestrą”. W XX w. rozwinęły ją I wojna światowa, totalitaryzmy (ministerstwo Goebbelsa, 1933) i badania nad opinią publiczną (Edward Bernays, *Propaganda*, 1928).

## Marketing polityczny

**Marketing polityczny** to planowe działania mające zapewnić kandydatowi lub partii zwycięstwo wyborcze: badania i segmentacja elektoratu, pozycjonowanie, budowa wizerunku, kampania w mediach i w internecie, sondaże, fundraising, spin doctoring i **mikrotregetowanie** (docieranie z reklamą do wybranych grup). Jego kontekstem jest demokratyczna konkurencja wyborcza.

| Kryterium | Socjotechnika | Propaganda | Marketing polityczny |
| --- | --- | --- | --- |
| cel | wpływ na zachowania | ukształtowanie światopoglądu i legitymizacja | zdobycie głosów i władzy |
| kontekst | różne dziedziny życia | państwa niedemokratyczne i wojny | demokratyczna kampania wyborcza |
| relacja | monolog, asymetria | monolog, kontrola | dwustronna, rynkowa |
| etyka | od perswazji do manipulacji | indoktrynacja i dezinformacja | spór o granice perswazji |

> **Zapamiętaj:** Socjotechnika to metoda (jak wpływać), propaganda — forma oddziaływania (co narzucić), marketing polityczny — zastosowanie w walce wyborczej.
`,
    check: {
      question: 'Wskaż najważniejszą różnicę między propagandą a marketingiem politycznym.',
      answer: 'Propaganda dąży do ukształtowania światopoglądu i podporządkowania odbiorcy (zwykle w państwie niedemokratycznym), a marketing polityczny służy zdobyciu głosów w demokratycznej walce wyborczej i opiera się na badaniach elektoratu.',
    },
  },
  {
    id: 'IX-4',
    sectionId: 'IX',
    number: 4,
    title: 'Dyfamacja',
    official: 'wyjaśnia pojęcie dyfamacji; podaje przykład oddziaływania propagandowego o charakterze zniesławiającym; charakteryzuje sposoby walki z dyfamacją;',
    lead: 'Dyfamacja to propaganda, która nie przekonuje, lecz niszczy — celowo i często kłamliwie. Jej ofiarą bywają osoby, grupy, narody i państwa.',
    content: `
## Czym jest dyfamacja?

**Dyfamacja** (łac. *diffamatio* — zniesławienie) to szerzenie fałszywych lub zniekształconych informacji w celu zdyskredytowania osoby, grupy, instytucji lub narodu. Czyni to za pomocą **propagandy zniesławiającej** (czarnej), ośmieszania, insynuacji i dehumanizacji — ofiarę przedstawia się jako zagrożenie lub „wroga ludu”. W prawie polskim pokrewne są **zniesławienie** (art. 212 k.k.) i **znieważenie** (art. 216 k.k.), ale dyfamacja to szersze zjawisko społeczne i polityczne.

## Przykłady propagandy zniesławiającej

- **Propaganda nazistowska** — gazeta „Der Stürmer” Juliusa Streichera, fałszywe *Protokoły mędrców Syjonu* i tzw. oszczerstwo krwi dyskredytowały Żydów i torowały drogę Holokaustowi.
- **Propaganda stalinowska** — określanie przeciwników „wrogami ludu” i procesy moskiewskie 1936–1938 zmierzały do zniszczenia ich reputacji i życia.
- **Propaganda PRL** — nazywanie Armii Krajowej i podziemia antykomunistycznego „zaplutymi karłami reakcji” zniesławiało żołnierzy walczących o niepodległość.
- **Propaganda rosyjska po 2022 r.** — przedstawianie Ukrainy jako państwa „nazistowskiego” usprawiedliwiało agresję; pokrewnym zjawiskiem jest fałszywe określenie „polskie obozy śmierci”.

## Jak walczyć z dyfamacją?

- **Środki prawne**: powództwo cywilne o ochronę dóbr osobistych (art. 23–24 k.c.), prywatny akt oskarżenia o zniesławienie (art. 212 k.k., z możliwością dowodu prawdy z art. 213 k.k.), sprostowanie prasowe, a w obronie dobrego imienia RP — nowelizacja ustawy o IPN z 2018 r.
- **Weryfikacja i demaskowanie**: fact-checking, sięganie do źródeł, edukacja medialna, szybka reakcja rzeczników i organizacji.
- **Kontr-mowa i odpowiedzialność platform**: rzeczowa odpowiedź na kłamstwo, zgłaszanie treści, moderacja (DSA).
- **Dyplomacja publiczna i pamięć**: muzea, instytuty, badania naukowe i kampanie informacyjne budujące wiarygodny obraz kraju.

> **Uwaga:** Nie każda krytyka jest dyfamacją. Ocena oparta na faktach, nawet ostra, nie jest zniesławieniem — granicę wyznacza fałsz i zamiar zdyskredytowania.
`,
    check: {
      question: 'Czym różni się dyfamacja od zwykłej krytyki i jakie są główne sposoby walki z nią?',
      answer: 'Dyfamacja opiera się na fałszywych lub zniekształconych informacjach szerzonych w celu zdyskredytowania ofiary, a krytyka może być ostra, ale oparta na faktach. Walka z nią obejmuje środki prawne (ochrona dóbr osobistych, art. 212 k.k., sprostowanie), fact-checking, kontr-mowę, moderację platform i edukację medialną.',
    },
  },
  {
    id: 'IX-5',
    sectionId: 'IX',
    number: 5,
    title: 'Soft power i wizerunek państwa',
    official: 'wyjaśnia pojęcie soft power i charakteryzuje znaczenie wizerunku państwa w polityce międzynarodowej;',
    lead: 'Państwo może zmuszać, płacić lub przyciągać. Soft power to trzecia droga: zdolność sprawiania, by inni sami chcieli tego samego, co my.',
    content: `
## Soft power — pojęcie

**Soft power** („miękka siła”) to zdolność państwa do wpływania na innych przez **przyciąganie**, a nie przymus lub zapłatę. Pojęcie wprowadził **Joseph Nye** (1990, *Bound to Lead*; 2004, *Soft Power*). Jej zasobami są: **kultura** (język, sztuka, popkultura, nauka), **wartości polityczne** (demokracja, prawa człowieka) i **polityka zagraniczna** (wiarygodność, multilateralizm, pomoc rozwojowa). Przeciwieństwem jest **hard power** — groźby i sankcje militarne oraz zachęty ekonomiczne. Połączenie obu to **smart power**, a **sharp power** to autorytarne oddziaływanie przez manipulację informacją i wykorzystywanie otwartości demokracji.

## Znaczenie wizerunku państwa

**Wizerunek (reputacja) państwa** to suma wyobrażeń o kraju za granicą. Wpływa na: napływ inwestycji i turystów, pozycję w negocjacjach i sojuszach, wiarygodność w organizacjach międzynarodowych, poparcie opinii publicznej dla polityki danego kraju oraz zdolność do przyciągania studentów i talentów. Zła reputacja rodzi bojkoty, nieufność i utrudnia współpracę. Wizerunek mierzą m.in. *Nation Brands Index* (Anholt–Ipsos) i *Global Soft Power Index* (Brand Finance).

## Przykłady

- **USA** — Hollywood, uniwersytety, muzyka, program Fulbrighta;
- **Wielka Brytania** — BBC World Service, British Council, język angielski;
- **Francja** — język, kuchnia, Luwr, Alliance Française;
- **Japonia** — anime, kuchnia, program Cool Japan i Japan Foundation;
- **Korea Południowa** — hallyu, K-pop, seriale i kino;
- **Chiny** — Instytuty Konfucjusza, dyplomacja pand, ale też działalność zaliczana do sharp power.

> **Zapamiętaj:** Soft power działa tylko wtedy, gdy wartości i kultura są autentyczne i wiarygodne — sama kampania reklamowa bez realnych dokonań nie zbuduje trwałego wizerunku.
`,
    check: {
      question: 'Czym jest soft power według Josepha Nye i jakie są jej główne zasoby?',
      answer: 'To zdolność państwa do wpływania na innych przez przyciąganie, a nie przymus ani płatności; jej zasobami są kultura, wartości polityczne i legitymowana polityka zagraniczna.',
    },
  },
  {
    id: 'IX-6',
    sectionId: 'IX',
    number: 6,
    title: 'Promocja kultury i wizerunku za granicą',
    official: 'wymienia przykłady zaangażowania różnych państw na rzecz upowszechniania za granicą korzystnego wizerunku własnej kultury;',
    lead: 'Od Instytutów Konfucjusza po brytyjskie stypendia Chevening — państwa od dekad inwestują w promocję własnej kultury i języka. To dyplomacja kulturalna w praktyce.',
    content: `
## Narzędzia promocji kultury

Państwa promują swój wizerunek przez **dyplomację publiczną** i **kulturalną**: instytuty kultury, szkoły języka, programy stypendialne, festiwale, wystawy, media zagraniczne i markę narodową (**nation branding**, Simon Anholt). Działania te mają budować zaufanie, przyciągać ludzi i tworzyć przychylność dla kraju.

## Przykłady państw

| Państwo | Instytucje i programy | Przykłady działań |
| --- | --- | --- |
| Francja | Alliance Française (1883), Institut français | język, kuchnia, Luwr, moda, kino |
| Wielka Brytania | British Council (1934), BBC World Service, Chevening | język angielski, uniwersytety, kampania GREAT od 2012 r. |
| Niemcy | Goethe-Institut (1951), DAAD | język niemiecki, stypendia, nauka |
| USA | Fulbright (1946), American Centers | Hollywood, uniwersytety, muzyka |
| Japonia | Japan Foundation (1972), Cool Japan | anime i manga, kuchnia, design |
| Korea Południowa | Korea Foundation, Instytuty King Sejong | hallyu: K-pop, seriale, kino, kosmetyki |
| Chiny | Instytuty Konfucjusza (od 2004), CGTN | język chiński, stypendia, dyplomacja pand |
| Polska | Instytut Adama Mickiewicza (2000), Instytuty Polskie, POT | Konkurs Chopinowski (od 1927), polska szkoła filmowa, „Wiedźmin”, „Niepodległa” |

## Polska perspektywa

Polska promuje kulturę przez **Instytut Adama Mickiewicza**, sieć Instytutów Polskich i Polską Organizację Turystyczną. Największe atuty to dokonania Chopina, Skłodowskiej-Curie i Kopernika, filmowcy (Wajda, Kieślowski) oraz gry komputerowe; program **„Niepodległa”** uczcił w 2018 r. stulecie odzyskania niepodległości.

> **Na maturze:** Wymaganie brzmi „wymienia przykłady różnych państw” — podaj minimum trzy państwa i konkretną instytucję lub działanie, nie tylko ogólne „promowanie kultury”.
`,
    check: {
      question: 'Podaj po jednym przykładzie promocji kultury ze strony Francji, Wielkiej Brytanii i Polski.',
      answer: 'Francja — Alliance Française i promocja języka oraz kuchni; Wielka Brytania — British Council, BBC World Service i stypendia Chevening; Polska — Instytut Adama Mickiewicza, Instytuty Polskie i Międzynarodowy Konkurs Chopinowski.',
    },
  },
  {
    id: 'IX-7',
    sectionId: 'IX',
    number: 7,
    title: 'Ograniczanie swobody wypowiedzi',
    official: 'podaje współczesne przykłady ograniczania swobody wypowiedzi;',
    lead: 'Wolność słowa nie jest nieograniczona — pytanie brzmi, kto, jak i w jakim celu ją ogranicza: demokratyczne państwo, autorytarny reżim czy prywatna platforma.',
    content: `
## Ramy prawne wolności słowa

W Polsce **art. 54 Konstytucji** gwarantuje wolność wyrażania poglądów i pozyskiwania oraz rozpowszechniania informacji, zakazując **cenzury prewencyjnej** i koncesjonowania prasy. Ograniczenia muszą wynikać z ustawy i spełniać warunki **art. 31 ust. 3**: być konieczne w demokratycznym państwie dla ochrony bezpieczeństwa, porządku publicznego, zdrowia, moralności lub praw innych osób oraz **proporcjonalne**. Podobnie brzmi **art. 10 EKPC**, dopuszczający ograniczenia „przewidziane ustawą i konieczne w społeczeństwie demokratycznym”. W kodeksie karnym granice wyznaczają m.in. zniesławienie (art. 212 k.k.), znieważenie Prezydenta (art. 135 k.k.) i Narodu (art. 133 k.k.), propagowanie totalitaryzmu i mowa nienawiści (art. 256–257 k.k.).

## Współczesne przykłady ograniczania

- **Rosja** — od 2022 r. ustawa o „fake newsach” o armii (kara do 15 lat), blokada Facebooka i Instagrama, zawieszenie lub zamknięcie niezależnych redakcji („Nowaja Gazieta”, radio „Echo Moskwy”), likwidacja „Memoriału” (2021).
- **Chiny** — „zapora ogniowa” i cenzura w internecie, brak dostępu do Google, YouTube i większości serwisów społecznościowych; w Hongkongu ustawa o bezpieczeństwie narodowym (2020) i zamknięcie „Apple Daily” (2021).
- **Białoruś** — po protestach 2020 r. zablokowano niezależne media i uznano je za ekstremistyczne, a tysiące osób zatrzymano za wpisy w internecie.
- **Turcja** — art. 299 k.k. o znieważeniu prezydenta i masowe procesy, blokada Wikipedii w latach 2017–2020.
- **Platformy i UE** — zablokowanie kont Donalda Trumpa po zamieszkach na Kapitolu (2021), obowiązki moderacji z DSA, unijny akt o sztucznej inteligencji (oznaczanie deepfake’ów od 2026 r.).

## Dwie strony medalu

Ograniczenia chronią godność, bezpieczeństwo i porządek publiczny, ale mogą też tłumić krytykę i wywoływać **efekt mrożący** (*chilling effect*) — strach przed karą powstrzymuje przed legalną wypowiedzią. Dlatego ETPC bada każdy przypadek według testu konieczności i proporcjonalności.

> **Uwaga:** Cenzura prewencyjna jest w Polsce zakazana, ale dopuszczalna jest odpowiedzialność za treść już opublikowaną (np. zniesławienie, mowa nienawiści).
`,
    check: {
      question: 'Na jakich trzech warunkach ograniczenie wolności wypowiedzi jest zgodne z art. 31 ust. 3 Konstytucji RP?',
      answer: 'Musi być ustanowione ustawą, być konieczne w demokratycznym państwie dla ochrony wymienionych wartości (bezpieczeństwa, porządku publicznego, środowiska, zdrowia, moralności lub praw innych osób) oraz pozostawać proporcjonalne i nie naruszać istoty wolności.',
    },
  },
  {
    id: 'IX-8',
    sectionId: 'IX',
    number: 8,
    title: 'Wolność słowa a odpowiedzialność',
    official: 'wyjaśnia związek między wolnością słowa a odpowiedzialnością za słowo.',
    lead: 'Wolność słowa nie kończy się tam, gdzie zaczyna się czyjaś godność — w demokracji każde słowo ma autora, który za nie odpowiada.',
    content: `
## Dlaczego wolność słowa jest fundamentem

Wolność wypowiedzi chronią: **art. 54 Konstytucji RP**, **art. 19 Powszechnej Deklaracji Praw Człowieka** (1948), **art. 19 MPPOiP** (1966), **art. 10 EKPC** (1950) i **art. 11 Karty Praw Podstawowych UE**. Uzasadnia się ją tym, że pozwala dochodzić do prawdy (John Milton, *Areopagitica*, 1644; John Stuart Mill, *O wolności*, 1859 — wolność słowa kończy się tam, gdzie zaczyna się krzywda innych), kontrolować władzę i współtworzyć demokrację. Oliver Wendell Holmes pisał o „wolnym rynku idei” (1919), a Louis Brandeis — że odpowiedzią na kłamstwo jest więcej mowy.

## Granice i odpowiedzialność

Wolność słowa nie jest absolutna — musi ustąpić przed **godnością, dobrym imieniem, prywatnością, bezpieczeństwem i porządkiem publicznym**. Odpowiedzialność za słowo ma kilka wymiarów:

- **moralna** — sumienie i etyka: nie kłam, nie znieważaj, nie szerz nienawiści;
- **karna** — zniesławienie (art. 212 k.k.), znieważenie (art. 216 k.k.), mowa nienawiści (art. 256–257 k.k.), nawoływanie do przestępstwa;
- **cywilna** — ochrona dóbr osobistych (art. 23–24 k.c.), zadośćuczynienie;
- **prasowa i dziennikarska** — sprostowanie, rzetelność, weryfikacja źródeł, Karta Etyczna Mediów;
- **społeczna** — hejt, dezinformacja i deepfake ranią jednostki oraz całą debatę publiczną.

Granicę między wolnością a odpowiedzialnością wyznacza **test proporcjonalności**: ograniczenie musi chronić ważne dobro i być konieczne. Orzecznictwo ETPC (np. sprawa *Delfi AS v. Estonia*, 2015) pokazuje, że za słowa w komentarzach odpowiada także portal.

> **Zapamiętaj:** Wolność słowa i odpowiedzialność nie są sprzeczne — odpowiedzialność jest granicą, która pozwala wszystkim korzystać z wolności na równych zasadach.
`,
    check: {
      question: 'Wyjaśnij związek między wolnością słowa a odpowiedzialnością za słowo.',
      answer: 'Wolność słowa chroni wypowiedź, ale nie zwalnia z konsekwencji: autor odpowiada moralnie, karnie i cywilnie za zniesławienie, znieważenie, mowę nienawiści lub naruszenie dóbr osobistych, a granice wyznacza test proporcjonalności.',
    },
  },
]

export const cards9: Flashcard[] = [
  {
    id: 'ix-1-komunikacja-spoleczna',
    sectionId: 'IX',
    lessonId: 'IX-1',
    term: 'Komunikacja społeczna',
    definition: 'Proces wymiany informacji, znaczeń i emocji między ludźmi, w którym nadawca koduje przekaz, odbiorca go dekoduje, a zrozumienie zależy od kanału, kontekstu i sprzężenia zwrotnego.',
  },
  {
    id: 'ix-2-media-masowe',
    sectionId: 'IX',
    lessonId: 'IX-2',
    term: 'Media masowe',
    definition: 'Środki komunikowania docierające do masowego odbiorcy (prasa, radio, telewizja, internet), pełniące funkcje informacyjne, opiniotwórcze, kontrolne, edukacyjne i rozrywkowe.',
  },
  {
    id: 'ix-2-banka-informacyjna',
    sectionId: 'IX',
    lessonId: 'IX-2',
    term: 'Bańka informacyjna',
    definition: 'Efekt personalizacji treści przez algorytmy platform, w którym odbiorca widzi głównie informacje zgodne z jego poglądami i trafia do zamkniętego obiegu.',
  },
  {
    id: 'ix-3-socjotechnika',
    sectionId: 'IX',
    lessonId: 'IX-3',
    term: 'Socjotechnika',
    definition: 'Wiedza i techniki wywierania wpływu na postawy i zachowania grup społecznych, od perswazji i framingu po manipulację i astroturfing.',
  },
  {
    id: 'ix-3-propaganda',
    sectionId: 'IX',
    lessonId: 'IX-3',
    term: 'Propaganda',
    definition: 'Systematyczne rozpowszechnianie treści prawdziwych, półprawdziwych lub fałszywych w celu ukształtowania pożądanych postaw i legitymizacji władzy.',
  },
  {
    id: 'ix-3-marketing-polityczny',
    sectionId: 'IX',
    lessonId: 'IX-3',
    term: 'Marketing polityczny',
    definition: 'Planowe działania kandydata lub partii (badania, segmentacja, reklama, sondaże), które mają zapewnić zwycięstwo wyborcze w demokratycznej konkurencji.',
  },
  {
    id: 'ix-4-dyfamacja',
    sectionId: 'IX',
    lessonId: 'IX-4',
    term: 'Dyfamacja',
    definition: 'Celowe szerzenie fałszywych lub zniekształconych informacji w celu zdyskredytowania osoby, grupy, instytucji lub narodu; forma propagandy zniesławiającej.',
  },
  {
    id: 'ix-4-sposoby-walki-z-dyfamacja',
    sectionId: 'IX',
    lessonId: 'IX-4',
    term: 'Sposoby walki z dyfamacją',
    definition: 'Ochrona dóbr osobistych i przepisy o zniesławieniu, sprostowanie prasowe, fact-checking, edukacja medialna, kontr-mowa, moderacja platform oraz dyplomacja publiczna.',
  },
  {
    id: 'ix-5-soft-power',
    sectionId: 'IX',
    lessonId: 'IX-5',
    term: 'Soft power',
    definition: 'Zdolność państwa do wpływania na innych przez przyciąganie — kulturę, wartości polityczne i wiarygodną politykę zagraniczną — zamiast przez przymus lub przekupstwo.',
  },
  {
    id: 'ix-5-wizerunek-panstwa',
    sectionId: 'IX',
    lessonId: 'IX-5',
    term: 'Wizerunek państwa',
    definition: 'Suma wyobrażeń o kraju funkcjonujących za granicą, wpływająca na inwestycje, turystykę, sojusze i wiarygodność w polityce międzynarodowej.',
  },
  {
    id: 'ix-6-dyplomacja-kulturalna',
    sectionId: 'IX',
    lessonId: 'IX-6',
    term: 'Dyplomacja kulturalna',
    definition: 'Działania państwa i instytucji promujące za granicą kulturę, język i dziedzictwo kraju w celu budowania pozytywnego wizerunku i trwałych relacji międzynarodowych.',
  },
  {
    id: 'ix-7-ograniczanie-wolnosci-slowa',
    sectionId: 'IX',
    lessonId: 'IX-7',
    term: 'Ograniczanie wolności słowa',
    definition: 'Dopuszczalne konstytucyjnie wyjątki od wolności wypowiedzi (art. 31 ust. 3 i art. 54 Konstytucji RP), które muszą wynikać z ustawy, być konieczne i proporcjonalne.',
  },
  {
    id: 'ix-8-wolnosc-slowa',
    sectionId: 'IX',
    lessonId: 'IX-8',
    term: 'Wolność słowa',
    definition: 'Gwarantowana m.in. przez art. 54 Konstytucji RP i art. 10 EKPC wolność wyrażania poglądów i rozpowszechniania informacji, ograniczana ustawowo i proporcjonalnie.',
  },
  {
    id: 'ix-8-odpowiedzialnosc-za-slowo',
    sectionId: 'IX',
    lessonId: 'IX-8',
    term: 'Odpowiedzialność za słowo',
    definition: 'Obowiązek ponoszenia moralnych, karnych, cywilnych i prasowych konsekwencji wypowiedzi, która zniesławia, znieważa, szerzy nienawiść lub narusza dobra osobiste.',
  },
]
