import type { Flashcard, RawLesson } from '../types'

export const section7: RawLesson[] = [
  {
    id: 'VII-1',
    sectionId: 'VII',
    number: 1,
    title: 'Migracja, imigracja, emigracja, repatriacja',
    official: 'wyjaśnia, czym są: migracja, imigracja, emigracja, repatriacja;',
    lead: 'Ludzie przemieszczają się od zawsze, ale każde z tych pojęć patrzy na to samo zjawisko z innej strony: z kraju wyjazdu, z kraju przyjazdu albo z perspektywy powrotu do ojczyzny.',
    content: `
## Podstawowe pojęcia

**Migracja** to przemieszczanie się ludności poza granice dotychczasowego miejsca zamieszkania. Może być **wewnętrzna** (np. ze wsi do miasta) lub **zewnętrzna** (międzynarodowa), dobrowolna lub przymusowa, czasowa lub stała. Patrząc z kraju wysyłającego, mówimy o **emigracji** (wyjeździe), a patrząc z kraju przyjmującego — o **imigracji** (napływie). **Saldo migracji** to różnica między imigracją a emigracją: dodatnie oznacza, że kraj zyskuje mieszkańców, ujemne — że ich traci.

**Repatriacja** to powrót do ojczyzny i osiedlenie się w niej osób, które znalazły się poza krajem wskutek deportacji, zesłania lub przesiedleń. W polskim prawie to szczególna forma imigracji: repatriantem jest osoba polskiego pochodzenia, która przybywa do Polski na podstawie wizy repatriacyjnej z zamiarem osiedlenia się na stałe (ustawa z 9 listopada 2000 r. o repatriacji).

## Przyczyny i rodzaje migracji

Wyróżniamy **czynniki wypychające** (push) — ubóstwo, bezrobocie, konflikt, prześladowania, klęski żywiołowe — oraz **przyciągające** (pull) — lepsza praca, wyższe płace, bezpieczeństwo, studia, łączenie rodzin. Migracje bywają **dobrowolne** i **przymusowe**; szczególną formą tych drugich jest **uchodźstwo** objęte ochroną międzynarodową (konwencja genewska z 1951 r.). **Migracja nieuregulowana** to przekraczanie granic bez wymaganych dokumentów lub pozostawanie bez prawa pobytu.

## Skutki migracji

Dla kraju pochodzenia emigracja oznacza utratę kapitału ludzkiego, ale też **przekazy pieniężne (remitancje)** od emigrantów. Dla kraju przyjmującego imigracja łagodzi niedobory pracy i wspiera starzejące się społeczeństwo, wymaga jednak polityki integracyjnej. Współczesna Polska po latach przewagi emigracji stała się krajem o dodatnim saldzie migracji, głównie za sprawą imigracji z Ukrainy, Białorusi i innych krajów.

> **Zapamiętaj:** Emigracja to wyjazd, imigracja to przyjazd, repatriacja to powrót do ojczyzny. Saldo migracji = imigracja minus emigracja.
`,
    check: {
      question: 'Czym różni się emigracja od imigracji i co to jest saldo migracji?',
      answer: 'Emigracja to wyjazd z kraju, imigracja — napływ do kraju; saldo migracji to różnica między liczbą imigrantów a liczbą emigrantów (dodatnie oznacza przewagę imigracji).',
    },
  },
  {
    id: 'VII-2',
    sectionId: 'VII',
    number: 2,
    title: 'Przemieszczenia ludności na ziemiach polskich XX–XXI w.',
    official: 'charakteryzuje zasięg i skalę przemieszczeń ludnościowych na ziemiach polskich w XX i XXI w.;',
    lead: 'XX wiek był na ziemiach polskich czasem masowych ruchów ludności: emigracji zarobkowej, wojennych deportacji, powojennych przesiedleń i przymusowych wysiedleń. W XXI wieku kierunek się odwrócił.',
    content: `
## Emigracja i wojny (do 1945 r.)

Na przełomie XIX i XX w. miliony Polaków wyjechały za chlebem do **Stanów Zjednoczonych**, Brazylii, Niemiec i Francji. Po odzyskaniu niepodległości emigracja zarobkowa trwała (Francja, Belgia, USA, Argentyna). **II wojna światowa** przyniosła przymusowe przesiedlenia i deportacje: wysiedlenia z Zamojszczyzny, wywózki obywateli polskich w głąb ZSRS (ok. 300–330 tys. osób w latach 1940–1941), zagładę ok. 3 mln polskich Żydów oraz ucieczki i ewakuacje ludności.

## Przesiedlenia i wysiedlenia po 1945 r.

Zmiana granic uruchomiła gigantyczne ruchy ludności: z Ziem Odzyskanych wysiedlono **kilka milionów Niemców**, z Kresów na Ziemie Odzyskane przesiedlono ok. 1,5 mln Polaków, a do ZSRS wyjechały setki tysięcy Ukraińców i Białorusinów. W 1947 r. **Akcja „Wisła”** przesiedliła przymusowo ok. 140 tys. Ukraińców i Łemków z południowo-wschodniej Polski na zachód i północ. Po wojnie wyjechały też setki tysięcy osób w ramach emigracji politycznej, a w 1968 r. kilkanaście tysięcy Polaków pochodzenia żydowskiego.

## XXI wiek: emigracja i nowa imigracja

Po wejściu Polski do UE w 2004 r. ruszyła fala emigracji zarobkowej, głównie do Wielkiej Brytanii, Irlandii, Niemiec, Holandii i Norwegii; poza granicami przebywa czasowo ok. 2–2,5 mln Polaków. Od 2014 r. Polska staje się krajem imigracyjnym: przyjeżdżają obywatele Ukrainy, Białorusi, Gruzji i państw Azji, a po 2022 r. blisko milion uchodźców wojennych z Ukrainy.

| Okres | Główne przemieszczenia |
| --- | --- |
| 1900–1939 | emigracja zarobkowa do USA, Brazylii, Niemiec, Francji |
| 1939–1945 | deportacje w głąb ZSRS, wysiedlenia, Holokaust, ucieczki |
| 1945–1948 | wysiedlenia Niemców, przesiedlenia Polaków z Kresów, Akcja „Wisła” |
| po 2004 | emigracja do UE, od 2014 r. imigracja zarobkowa i uchodźcy |

> **Zapamiętaj:** W XX w. ziemie polskie były przede wszystkim źródłem emigrantów; w XXI w. stają się coraz częściej celem imigrantów.
`,
    check: {
      question: 'Jakie były najważniejsze przymusowe przemieszczenia ludności na ziemiach polskich w XX w.?',
      answer: 'Deportacje w głąb ZSRS w latach 1940–1941, wysiedlenia Niemców po 1945 r., przesiedlenia Polaków z Kresów, wysiedlenia Ukraińców i Białorusinów do ZSRS oraz Akcja „Wisła” w 1947 r.',
    },
  },
  {
    id: 'VII-3',
    sectionId: 'VII',
    number: 3,
    title: 'Repatriacja Polaków; repatriacja a wysiedlenie',
    official: 'przedstawia proces repatriacji Polaków w XX i XXI w.; wskazuje różnice między „repatriacją” a „wysiedleniem”;',
    lead: 'Repatriacja bywa mylona z wysiedleniem, choć oznaczają przeciwne kierunki: jeden to powrót do ojczyzny, drugi — przymusowe wypędzenie z domu. Warto znać zarówno historię, jak i obecne przepisy.',
    content: `
## Repatriacja w XX wieku

Po I wojnie światowej do odradzającej się Polski wróciły miliony Polaków z Rosji, Niemiec i Austrii. Po II wojnie światowej w nowych granicach znalazło się ok. 1,5 mln Polaków przesiedlonych z Kresów, a wielu wracało z Europy Zachodniej. W latach 1956–1959 z ZSRS wróciło ok. 250 tys. Polaków. Władze PRL nazywały te wyjazdy „repatriacją”, choć dla mieszkańców Kresów były to **przesiedlenia** w nowe granice państwa.

## Współczesna repatriacja według ustawy z 2000 r.

Obowiązuje **ustawa z 9 listopada 2000 r. o repatriacji**. Wizę krajową w celu repatriacji może otrzymać osoba polskiego pochodzenia, która przed **1 stycznia 2001 r.** zamieszkiwała na stałe w Armenii, Azerbejdżanie, Gruzji, Kazachstanie, Kirgistanie, Tadżykistanie, Turkmenistanie, Uzbekistanie lub w azjatyckiej części Rosji, a ją samą lub jej przodków objęły **deportacja lub zesłanie** z powodu polskiego pochodzenia. Po przybyciu repatriant nabywa obywatelstwo polskie i może korzystać z pomocy państwa, np. wsparcia w znalezieniu mieszkania. Wniosek o wizę repatriacyjną składa się w konsulacie RP.

## Repatriacja a wysiedlenie

| Kryterium | Repatriacja | Wysiedlenie |
| --- | --- | --- |
| Kierunek | powrót do ojczyzny, osiedlenie się w Polsce | przymusowe usunięcie z miejsca zamieszkania |
| Charakter | zwykle dobrowolny wybór, choć przyczyną bywają deportacje przodków | przymusowe działanie władz |
| Przykład | przyjazd repatrianta z Kazachstanu na wizie repatriacyjnej | wysiedlenia Niemców po 1945 r., Akcja „Wisła” 1947 |

> **Zapamiętaj:** Repatriacja to powrót i osiedlenie się w kraju ojczystym, wysiedlenie — przymusowe wypędzenie z dotychczasowego miejsca zamieszkania. To pojęcia o przeciwnej logice.
`,
    check: {
      question: 'Kto może ubiegać się o wizę repatriacyjną na podstawie ustawy z 2000 r.?',
      answer: 'Osoba polskiego pochodzenia, która przed 1 stycznia 2001 r. mieszkała na stałe w Armenii, Azerbejdżanie, Gruzji, Kazachstanie, Kirgistanie, Tadżykistanie, Turkmenistanie, Uzbekistanie lub azjatyckiej części Rosji i której samej lub przodków dotyczyły deportacja lub zesłanie.',
    },
  },
  {
    id: 'VII-4',
    sectionId: 'VII',
    number: 4,
    title: 'Największe skupiska Polaków na świecie',
    official: 'wskazuje największe skupiska Polaków na świecie w XXI w.;',
    lead: 'Polska diaspora liczy kilkanaście milionów osób: od potomków XIX-wiecznych emigrantów w Chicago po najnowszą emigrację w Londynie i Oslo. Warto znać jej największe skupiska.',
    content: `
## Polonia i jej szacunki

**Polonia** to Polacy oraz osoby polskiego pochodzenia mieszkające na stałe za granicą, wraz z ich organizacjami. Szacuje się, że poza Polską żyje **ok. 18–20 mln** osób polskiego pochodzenia, przy czym dane różnią się w zależności od sposobu liczenia (obywatelstwo, pochodzenie, deklaracja w spisie). Najnowsza emigracja zarobkowa po 2004 r. to z kolei ok. 2–2,5 mln osób przebywających czasowo za granicą.

## Największe skupiska

| Kraj | Szacunkowa liczebność | Uwagi |
| --- | --- | --- |
| USA | ok. 8–9 mln | Chicago, Nowy Jork, New Jersey, Pensylwania; największa Polonia |
| Niemcy | ok. 2–2,5 mln | emigracja XIX-wieczna w Zagłębiu Ruhry, powojenna i współczesna |
| Brazylia | ok. 1,5–1,8 mln | Kurytyba i stan Parana, emigracja z XIX w. |
| Wielka Brytania | ok. 1–1,5 mln | Londyn i inne miasta, emigracja po 2004 r. |
| Kanada | ok. 1 mln | Toronto, Manitoba; Polonia kresowa po 1945 r. |
| Francja | ok. 1 mln | emigracja zarobkowa z XIX i XX w., górnictwo na północy |

Poza tym znaczące społeczności polskie mieszkają w **Argentynie**, **Australii**, **Irlandii**, **Holandii**, **Norwegii**, a także na **Litwie**, **Białorusi** i **Ukrainie** — są to głównie mniejszości i wspólnoty polskie na ziemiach historycznie związanych z Polską.

## Kto wspiera Polonię?

Polskie państwo i organizacje pozarządowe wspierają emigrację m.in. przez **Kartę Polaka**, naukę języka polskiego w szkołach sobotnich, stypendia, festiwale i media polonijne. Działają **Stowarzyszenie „Wspólnota Polska”**, Kongres Polonii Amerykańskiej, instytuty polskie i konsulaty. Polonia pełni funkcję **ambasadora Polski**: promuje kulturę, lobbuje na rzecz naszego kraju i podtrzymuje więź z ojczyzną.

> **Zapamiętaj:** Największe skupiska Polaków to USA, Niemcy, Brazylia, Wielka Brytania, Kanada i Francja. Polonia to nie tylko emigracja zarobkowa, lecz także dawna emigracja polityczna i mniejszości na Wschodzie.
`,
    check: {
      question: 'Wymień pięć krajów z największymi skupiskami Polaków lub osób polskiego pochodzenia.',
      answer: 'USA, Niemcy, Brazylia, Wielka Brytania, Kanada (oraz Francja) — szacunki podają od ok. 1 mln do ok. 8–9 mln osób w USA.',
    },
  },
  {
    id: 'VII-5',
    sectionId: 'VII',
    number: 5,
    title: 'Wkład emigracji w polskie życie narodowe',
    official: 'charakteryzuje wkład emigracji polskiej w polskie życie narodowe w XX i XXI w.;',
    lead: 'Gdy Polska nie istniała na mapie albo była pod presją komunizmu, emigracja stała się drugim ośrodkiem życia narodowego: tworzyła literaturę, naukę, politykę i szkołę.',
    content: `
## Wielka Emigracja i emigracja polityczna

Po powstaniu listopadowym uchodźcy utworzyli w Paryżu **Wielką Emigrację**, która stała się politycznym i kulturalnym centrum narodu. Działali tam **Adam Mickiewicz**, **Juliusz Słowacki**, **Zygmunt Krasiński**, **Fryderyk Chopin**, **Joachim Lelewel**, a książę **Adam Jerzy Czartoryski** kierował obozem politycznym zwanym Hotelem Lambert. Powstały instytucje: Towarzystwo Literackie Polskie (1832), Biblioteka Polska w Paryżu (1838) i Muzeum Polskie w Rapperswilu (1870).

## Emigracja niepodległościowa po 1945 r.

Po II wojnie światowej na Zachodzie pozostały setki tysięcy Polaków. Działał **rząd RP na uchodźstwie** z siedzibą w Londynie (do 1990 r.). Na emigracji powstały: **Instytut Literacki** i miesięcznik **„Kultura”** w Maisons-Laffitte (Jerzy Giedroyc), **Radio Wolna Europa** (z Janem Nowakiem-Jeziorańskim), Polski Uniwersytet na Obczyźnie (PUNO, 1949) i Polski Instytut Naukowy w Ameryce (PIASA, 1942). Pisali tam Czesław Miłosz, Witold Gombrowicz i Gustaw Herling-Grudziński. Ta kultura niezależna stanowiła alternatywę wobec cenzury PRL.

## Emigracja po 1989 r. i w XXI wieku

Emigracja solidarnościowa lat 80. oraz emigracja po 2004 r. wspierały kraj: wysyłały **przekazy pieniężne**, zakładały firmy, przekazywały kompetencje, promowały Polskę w UE i USA. Polonia lobbowała na rzecz wejścia Polski do **NATO** (1999) i Unii Europejskiej (2004). Szkoły sobotnie, harcerstwo, festiwale i media polonijne podtrzymują język i tożsamość kolejnych pokoleń.

> **Zapamiętaj:** Emigracja wniosła do życia narodowego literaturę i sztukę Wielkiej Emigracji, niepodległościowe instytucje po 1945 r. oraz kapitał i promocję Polski po 1989 r.
`,
    check: {
      question: 'Jaką rolę odegrała emigracja polska w życiu narodowym po 1945 r.?',
      answer: 'Podtrzymywała ciągłość państwa (rząd RP na uchodźstwie), tworzyła niezależną kulturę i naukę (Instytut Literacki, „Kultura”, PUNO, PIASA, Radio Wolna Europa) oraz promowała Polskę i lobbowała na rzecz NATO i UE.',
    },
  },
  {
    id: 'VII-6',
    sectionId: 'VII',
    number: 6,
    title: 'Karta Polaka',
    official: 'wyjaśnia, czym jest „Karta Polaka” i wskazuje przykłady jej praktycznego zastosowania;',
    lead: 'Karta Polaka to dokument dla osób polskiego pochodzenia ze Wschodu, które czują się częścią narodu polskiego. Nie daje obywatelstwa, ale otwiera drzwi do pracy, nauki i kultury.',
    content: `
## Czym jest Karta Polaka?

**Karta Polaka** to dokument potwierdzający przynależność do Narodu Polskiego, uregulowany **ustawą z 7 września 2007 r. o Karcie Polaka**. Przyznaje ją **konsul RP** na wniosek osoby, która nie ma obywatelstwa polskiego ani zezwolenia na pobyt stały w Polsce, jest obywatelem jednego z państw byłego ZSRR (m.in. Ukrainy, Białorusi, Litwy, Łotwy, Rosji, Kazachstanu) i spełnia łącznie warunki: złoży pisemną **deklarację przynależności do Narodu Polskiego**, wykaże **podstawową znajomość języka polskiego** oraz związek z polskością, a także udokumentuje **polskie pochodzenie** (co najmniej jedno z rodziców lub dziadków albo dwoje pradziadków było narodowości polskiej) bądź przedstawi **zaświadczenie organizacji polonijnej**. Karta jest ważna 10 lat, a po 65. roku życia — bezterminowo.

## Praktyczne zastosowanie

Posiadacz Karty Polaka ma prawo do:

- wykonywania pracy w Polsce bez zezwolenia na pracę;
- podejmowania i wykonywania działalności gospodarczej na takich samych zasadach jak obywatele polscy;
- kształcenia (szkół, studiów) na zasadach przewidzianych ustawą;
- korzystania z opieki zdrowotnej w stanach nagłych;
- ulgi 37% przy przejazdach jednorazowych pociągami osobowymi i pospiesznymi;
- bezpłatnego wstępu do muzeów państwowych oraz pomocy konsula;
- zwolnienia z opłat konsularnych w postępowaniu o nadanie obywatelstwa polskiego.

## Czego Karta nie daje?

Karta Polaka **nie jest dokumentem podróży** i nie uprawnia do przekraczania granicy ani do osiedlenia się w Polsce; nie daje też obywatelstwa ani praw wyborczych. Ułatwia natomiast ubieganie się o wizę krajową, pobyt stały i obywatelstwo.

> **Uwaga:** Karta Polaka potwierdza więź z narodem, ale nie zastępuje obywatelstwa. To częsta pułapka w zadaniach maturalnych.
`,
    check: {
      question: 'Jakie warunki musi spełnić cudzoziemiec, aby otrzymać Kartę Polaka?',
      answer: 'Musi być obywatelem państwa byłego ZSRR, złożyć deklarację przynależności do Narodu Polskiego, wykazać podstawową znajomość języka polskiego i polskie pochodzenie (lub zaświadczenie organizacji polonijnej) oraz nie mieć obywatelstwa polskiego.',
    },
  },
  {
    id: 'VII-7',
    sectionId: 'VII',
    number: 7,
    title: 'Współczesne ruchy migracyjne na świecie',
    official: 'opisuje przyczyny i kierunki ruchów migracyjnych we współczesnym świecie, ze szczególnym uwzględnieniem zmieniającej się sytuacji w Europie (od migracji z Europy do migracji do Europy), także w obliczu kryzysu klimatycznego;',
    lead: 'W XIX i XX wieku Europejczycy wyjeżdżali za ocean; dziś Europa jest celem migracji. Ten zwrot, wraz z kryzysem klimatycznym, zmienia politykę, gospodarkę i społeczeństwa całego świata.',
    content: `
## Przyczyny migracji

Współczesne ruchy migracyjne napędzają czynniki **ekonomiczne** (różnice w płacach i bezrobocie), **demograficzne** (młodzież w krajach Globalnego Południa), **polityczne** (wojny, prześladowania, konflikty: Syria, Ukraina, Afganistan, Sudan) oraz **ekologiczne**. Dochodzą do nich motywy rodzinne, edukacyjne i religijne, a także rozwój transportu i łączności, który obniża koszt przemieszczania się.

## Od migracji z Europy do migracji do Europy

W XIX i na początku XX w. **Europa była kontynentem emigracji** — miliony ludzi płynęły do USA, Kanady, Brazylii i Argentyny. Po II wojnie światowej role się odwróciły: Europa potrzebowała rąk do pracy i zaczęła przyjmować imigrantów z Turcji, Włoch, Jugosławii, Afryki Północnej i dawnych kolonii. Po 2004 r. wewnątrz Unii Europejskiej rozwinęły się migracje ze wschodu i południa na zachód i północ, a wolny przepływ osób w strefie Schengen stał się codziennością.

Dziś główne szlaki prowadzą z Afryki przez Morze Śródziemne do Włoch i Hiszpanii, z Bliskiego Wschodu przez Turcję i Bałkany, z Ameryki Środkowej do USA oraz z Azji Południowej do państw Zatoki Perskiej. W latach 2015–2016 Europa przeżyła **kryzys migracyjny** związany z napływem uchodźców z Syrii i innych krajów; UE odpowiada m.in. ochroną granic przez Frontex, polityką azylową i umowami z państwami pochodzenia.

## Kryzys klimatyczny a migracje

Zmiany klimatu — susze, pustynnienie, powodzie, podnoszenie się poziomu mórz — wypychają ludzi z Sahelu, Azji Południowej, wysp Pacyfiku i Ameryki Środkowej. ONZ i Bank Światowy szacują, że do 2050 r. migracje klimatyczne mogą objąć dziesiątki, a nawet ponad 200 mln osób, głównie **wewnątrz państw**. **Uchodźcy klimatyczni** nie są objęci konwencją genewską z 1951 r., bo nie spełniają definicji prześladowania; to luka prawna, którą społeczność międzynarodowa próbuje wypełnić.

> **Na maturze:** Pokaż zwrot „od migracji z Europy do migracji do Europy” oraz wyjaśnij, że kryzys klimatyczny tworzy nową kategorię migrantów przymusowych.
`,
    check: {
      question: 'Wyjaśnij, na czym polega zmiana roli Europy w migracjach od XIX w. do współczesności.',
      answer: 'W XIX i na początku XX w. Europa była kontynentem emigracji (masowe wyjazdy do Ameryk), a po II wojnie światowej stała się kontynentem imigracyjnym, przyciągającym migrantów z byłych kolonii, Afryki, Bliskiego Wschodu i Europy Wschodniej.',
    },
  },
  {
    id: 'VII-8',
    sectionId: 'VII',
    number: 8,
    title: 'Niż i wyż demograficzny',
    official: 'wyjaśnia pojęcia niżu i wyżu demograficznego;',
    lead: 'Liczba urodzeń nie jest stała: raz rośnie, raz spada, a każda fala odbija się w szkołach, na rynku pracy i w systemie emerytalnym. Są to fale, które demografowie nazywają wyżem i niżem demograficznym.',
    content: `
## Pojęcia podstawowe

**Wyż demograficzny** to okresowy wzrost liczby urodzeń powyżej przeciętnego poziomu, nazywany też *baby boomem*. **Niż demograficzny** to okresowy spadek liczby urodzeń poniżej przeciętnego poziomu (*baby bust*). Oba zjawiska mają charakter falowy: po wyżu zwykle przychodzi niż, a gdy duże pokolenie wchodzi w wiek rozrodczy, powstaje **echo wyżu**.

Podstawowe wskaźniki to **współczynnik urodzeń** (liczba urodzeń na 1000 mieszkańców), **współczynnik dzietności** (przeciętna liczba dzieci na jedną kobietę w wieku rozrodczym; wartość zapewniająca zastępowalność pokoleń to ok. **2,1**) oraz **przyrost naturalny** (urodzenia minus zgony).

## Wyże i niże w Polsce

Po II wojnie światowej Polska przeżyła **powojenny wyż demograficzny** lat 50., związany z zaspokojeniem odłożonych potrzeb rodzinnych i poprawą warunków życia. W latach 70. i 80. pojawiło się jego **echo** — gdy dorosło pokolenie z wyżu, największa fala urodzeń sięgnęła ok. 700 tys. dzieci rocznie. Od lat 90. nastąpił głęboki **niż demograficzny**, związany z transformacją, większą aktywnością zawodową kobiet i zmianą modelu rodziny. Od 2004 r. notowano niewielkie odbicie, ale po 2010 r. liczba urodzeń znów malała: w 2025 r. wyniosła ok. 238 tys., a współczynnik dzietności spadł do ok. 1,1.

## Skutki

| Zjawisko | Szanse | Zagrożenia |
| --- | --- | --- |
| wyż demograficzny | więcej rąk do pracy, większy rynek wewnętrzny, młodzież i innowacyjność | presja na szkoły, mieszkania i infrastrukturę, bezrobocie wśród młodych |
| niż demograficzny | mniejsza konkurencja o miejsca w szkołach, większa troska o jakość edukacji | starzenie się społeczeństwa, niedobór pracowników, problemy systemu emerytalnego, wyludnianie regionów |

Starzenie się ludności mierzy się m.in. **wskaźnikiem obciążenia demograficznego** osobami starszymi, czyli stosunkiem liczby osób w wieku poprodukcyjnym do liczby osób w wieku produkcyjnym. Rosnąca liczba seniorów i malejąca liczba urodzeń oznaczają, że coraz mniej pracujących finansuje emerytury i opiekę zdrowotną.

> **Zapamiętaj:** Wyż to fala wzrostu urodzeń, niż — fala spadku. Niż demograficzny w Polsce po 1990 r. prowadzi do starzenia się społeczeństwa i wyzwań dla rynku pracy oraz finansów publicznych.
`,
    check: {
      question: 'Czym różni się wyż demograficzny od niżu demograficznego?',
      answer: 'Wyż to okresowy wzrost liczby urodzeń powyżej przeciętnego poziomu, a niż — okresowy spadek urodzeń poniżej tego poziomu; oba zjawiska mają charakter falowy i wpływają na strukturę wieku ludności.',
    },
  },
  {
    id: 'VII-9',
    sectionId: 'VII',
    number: 9,
    title: 'Wzrost demograficzny a rozwój Polski',
    official: 'charakteryzuje rolę wzrostu demograficznego dla perspektyw rozwojowych kraju, zestawia to z obecną sytuacją Polski w tym zakresie;',
    lead: 'Demografia to nie wszystko, ale bez ludzi nie ma gospodarki, podatków ani obronności. Polska stoi dziś przed paradoksem: wciąż ma sporą populację, a jednocześnie najmniej urodzeń od czasów wojny.',
    content: `
## Jak ludność wpływa na rozwój?

Wzrost demograficzny zasila gospodarkę przez **podaż pracy**, większy **popyt konsumpcyjny**, więcej młodych ludzi skłonnych do zakładania firm i innowacji oraz większe wpływy z podatków i składek. Gdy duże pokolenia wchodzą na rynek pracy, powstaje **dywidenda demograficzna** — chwilowa nadwyżka osób w wieku produkcyjnym nad osobami w wieku nieprodukcyjnym, która przyspiesza wzrost gospodarczy. Sam wzrost liczby ludności nie gwarantuje jednak rozwoju: bez edukacji, ochrony zdrowia, infrastruktury i miejsc pracy może oznaczać bezrobocie i napięcia społeczne. Liczy się **kapitał ludzki** — wykształcenie, zdrowie i kompetencje obywateli.

## Obecna sytuacja Polski

Polska ma ok. 37 mln mieszkańców, a jej sytuacja demograficzna jest trudna. Współczynnik dzietności wynosi ok. **1,1** (w 2024 r. 1,10), czyli znacznie poniżej poziomu zastępowalności pokoleń (2,1), a liczba urodzeń spadła w 2025 r. do ok. 238 tys. Społeczeństwo się starzeje: rośnie udział osób w wieku poprodukcyjnym, kurczy się grupa w wieku produkcyjnym. Częściowo łagodzi to **imigracja** — m.in. z Ukrainy, Białorusi i Gruzji — oraz rosnąca aktywność zawodowa kobiet i osób starszych.

## Szanse i wyzwania

Polityka państwa odpowiada na te wyzwania m.in. przez politykę prorodzinną (świadczenie wychowawcze 800+, programy opieki nad dziećmi), politykę migracyjną, wydłużanie wieku pracy i wsparcie **srebrnej gospodarki** — usług i produktów dla seniorów. Największym zagrożeniem jest spadek liczby osób pracujących, który obciąża system emerytalny i opiekę zdrowotną. Odpowiedzią może być wzrost produktywności, automatyzacja, inwestycje w edukację oraz przemyślana polityka imigracyjna i repatriacyjna.

> **Zapamiętaj:** Wzrost demograficzny wspiera rozwój tylko wtedy, gdy idzie w parze z edukacją i pracą. Dziś głównym wyzwaniem Polski nie jest boom, lecz niski współczynnik dzietności i starzenie się społeczeństwa.
`,
    check: {
      question: 'Jak wzrost demograficzny wpływa na perspektywy rozwojowe kraju?',
      answer: 'Zwiększa podaż pracy, popyt konsumpcyjny, wpływy podatkowe i innowacyjność (dywidenda demograficzna), ale przynosi korzyści tylko przy odpowiednim kapitale ludzkim i miejscach pracy.',
    },
  },
  {
    id: 'VII-10',
    sectionId: 'VII',
    number: 10,
    title: 'Globalne tendencje demograficzne',
    official: 'charakteryzuje w ogólnym zarysie globalne tendencje demograficzne, wskazując, które kontynenty odnotowują w ciągu ostatnich 30 lat wzrost, a które – stagnację demograficzną.',
    lead: 'Świat liczy dziś ponad 8 miliardów mieszkańców, ale tempo wzrostu wyraźnie hamuje. Przyszłość demografii rozstrzyga się przede wszystkim w Afryce, podczas gdy Europa stoi w miejscu.',
    content: `
## Od eksplozji do spowolnienia

W XX wieku liczba ludności świata wzrosła z ok. 1,6 mld do ponad 6 mld; to **eksplozja demograficzna**, wynikająca najpierw ze spadku umieralności, a potem z wysokiej dzietności w krajach rozwijających się. W 2022 r. świat przekroczył **8 mld** mieszkańców. Prognozy ONZ wskazują, że wzrost wyhamuje około lat 80. XXI w. na poziomie ok. 10,3 mld osób, po czym liczba ludności zacznie się stabilizować lub powoli malać. Wiąże się to z **przejściem demograficznym** — zmianą z modelu wysokiej dzietności i umieralności do niskiej dzietności i długiego życia.

## Kontynenty: kto rośnie, kto stoi

| Kontynent | Tendencja w ostatnich 30 latach | Uwagi |
| --- | --- | --- |
| Afryka | najszybszy wzrost | wysoka dzietność, młoda struktura wieku; Nigeria, Niger, Demokratyczna Republika Konga |
| Azja | wzrost, ale tempo słabnie | najludniejszy kontynent; Indie od 2023 r. przed Chinami; starzenie się Japonii i Korei Południowej |
| Ameryka Północna | umiarkowany wzrost | USA i Kanada — wzrost dzięki imigracji |
| Ameryka Łacińska | wyhamowanie | Brazylia i Meksyk: dzietność poniżej 2,1, starzenie się |
| Europa | stagnacja demograficzna | ujemny przyrost naturalny, starzenie się; wzrost tylko dzięki migracjom |
| Australia i Oceania | wolny wzrost | głównie dzięki imigracji |

## Co to oznacza dla świata?

Udział Afryki w ludności świata będzie rósł, a Europy i części Azji — malał. W krajach bogatych brakuje rąk do pracy, co zwiększa znaczenie migracji; w krajach rozwijających się wciąż przybywa młodych ludzi potrzebujących edukacji i zatrudnienia. Starzenie się społeczeństw zmusza państwa do reform emerytalnych i rozwoju **srebrnej gospodarki**, a różnice demograficzne stają się elementem rywalizacji geopolitycznej.

> **Zapamiętaj:** Afryka i Azja to motory wzrostu ludności świata, Europa to kontynent stagnacji demograficznej, a Ameryka Łacińska i Azja Wschodnia szybko się starzeją.
`,
    check: {
      question: 'Które kontynenty odnotowują wzrost demograficzny, a który stagnację?',
      answer: 'Wzrost odnotowują Afryka (najszybciej), Azja, Ameryka Północna, Ameryka Łacińska i Oceania, natomiast Europa znajduje się w stagnacji demograficznej — jej ludność się starzeje i nie rośnie bez imigracji.',
    },
  },
]

export const cards7: Flashcard[] = [
  {
    id: 'vii-1-migracja',
    sectionId: 'VII',
    lessonId: 'VII-1',
    term: 'Migracja',
    definition: 'Przemieszczanie się ludzi poza granice dotychczasowego miejsca zamieszkania, wewnątrz kraju lub za granicę, dobrowolne albo przymusowe.',
  },
  {
    id: 'vii-1-saldo-migracji',
    sectionId: 'VII',
    lessonId: 'VII-1',
    term: 'Saldo migracji',
    definition: 'Różnica między liczbą imigrantów przybywających do danego kraju a liczbą emigrantów z niego wyjeżdżających; wartość dodatnia oznacza wzrost liczby ludności.',
  },
  {
    id: 'vii-2-akcja-wisla',
    sectionId: 'VII',
    lessonId: 'VII-2',
    term: 'Akcja „Wisła”',
    definition: 'Przymusowe przesiedlenie ok. 140 tys. Ukraińców i Łemków z południowo-wschodniej Polski na Ziemie Odzyskane w 1947 r.',
  },
  {
    id: 'vii-3-repatriant',
    sectionId: 'VII',
    lessonId: 'VII-3',
    term: 'Repatriant',
    definition: 'Osoba polskiego pochodzenia, której samej lub przodków dotyczyły deportacja lub zesłanie, przybyła do Polski na wizie repatriacyjnej z kraju wymienionego w ustawie z 2000 r.',
  },
  {
    id: 'vii-3-repatriacja-wysiedlenie',
    sectionId: 'VII',
    lessonId: 'VII-3',
    term: 'Repatriacja a wysiedlenie',
    definition: 'Repatriacja to powrót do ojczyzny osób polskiego pochodzenia i osiedlenie się w Polsce, a wysiedlenie to przymusowe usunięcie ludności z miejsca zamieszkania przez władze.',
  },
  {
    id: 'vii-4-polonia',
    sectionId: 'VII',
    lessonId: 'VII-4',
    term: 'Polonia',
    definition: 'Polacy i osoby polskiego pochodzenia mieszkające na stałe za granicą oraz ich instytucje; największe skupiska to USA, Niemcy, Brazylia, Wielka Brytania i Kanada.',
  },
  {
    id: 'vii-5-rzad-rp-na-uchodzstwie',
    sectionId: 'VII',
    lessonId: 'VII-5',
    term: 'Rząd RP na uchodźstwie',
    definition: 'Instytucja władzy Rzeczypospolitej działająca na emigracji w latach 1939–1990, początkowo we Francji, potem w Londynie, symbolizująca ciągłość państwa polskiego.',
  },
  {
    id: 'vii-5-kultura-paryska',
    sectionId: 'VII',
    lessonId: 'VII-5',
    term: 'Kultura paryska',
    definition: 'Środowisko skupione wokół Instytutu Literackiego i miesięcznika „Kultura” Jerzego Giedroyca w Maisons-Laffitte, kształtujące niezależną myśl polityczną i literaturę emigracyjną.',
  },
  {
    id: 'vii-6-karta-polaka',
    sectionId: 'VII',
    lessonId: 'VII-6',
    term: 'Karta Polaka',
    definition: 'Dokument przyznawany przez konsula RP osobie polskiego pochodzenia z państw byłego ZSRR, potwierdzający przynależność do Narodu Polskiego i dający ułatwienia m.in. w pracy i nauce.',
  },
  {
    id: 'vii-6-deklaracja-przynaleznosci',
    sectionId: 'VII',
    lessonId: 'VII-6',
    term: 'Deklaracja przynależności do Narodu Polskiego',
    definition: 'Pisemne oświadczenie składane przed konsulem we wniosku o Kartę Polaka, w którym wnioskodawca wyraża wolę utożsamiania się z narodem polskim.',
  },
  {
    id: 'vii-7-czynniki-push-pull',
    sectionId: 'VII',
    lessonId: 'VII-7',
    term: 'Czynniki push i pull',
    definition: 'Czynniki wypychające (push) skłaniające do opuszczenia miejsca zamieszkania i przyciągające (pull) zachęcające do osiedlenia się w nowym miejscu.',
  },
  {
    id: 'vii-7-migracja-klimatyczna',
    sectionId: 'VII',
    lessonId: 'VII-7',
    term: 'Migracja klimatyczna',
    definition: 'Przemieszczanie się ludzi wymuszone skutkami zmian klimatu, takimi jak susze, powodzie i podnoszenie poziomu mórz, nieobjęte ochroną konwencji genewskiej.',
  },
  {
    id: 'vii-8-wyz-demograficzny',
    sectionId: 'VII',
    lessonId: 'VII-8',
    term: 'Wyż demograficzny',
    definition: 'Okresowy wzrost liczby urodzeń powyżej przeciętnego poziomu, np. powojenny wyż lat 50. w Polsce i jego echo w latach 80.',
  },
  {
    id: 'vii-8-niz-demograficzny',
    sectionId: 'VII',
    lessonId: 'VII-8',
    term: 'Niż demograficzny',
    definition: 'Okresowy spadek liczby urodzeń poniżej przeciętnego poziomu, prowadzący do starzenia się społeczeństwa i kurczenia się zasobów pracy.',
  },
  {
    id: 'vii-9-dywidenda-demograficzna',
    sectionId: 'VII',
    lessonId: 'VII-9',
    term: 'Dywidenda demograficzna',
    definition: 'Korzyść gospodarcza z chwilowej nadwyżki osób w wieku produkcyjnym nad osobami w wieku nieprodukcyjnym, sprzyjająca wzrostowi gospodarczemu.',
  },
  {
    id: 'vii-10-stagnacja-demograficzna',
    sectionId: 'VII',
    lessonId: 'VII-10',
    term: 'Stagnacja demograficzna',
    definition: 'Stan, w którym liczba ludności kraju lub kontynentu przestaje rosnąć lub maleje, typowy dla Europy, związany z niską dzietnością i starzeniem się społeczeństwa.',
  },
]
