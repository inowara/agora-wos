import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const base = (process.env.BASE_URL ?? 'http://localhost:4173').replace(/\/+$/, '')
const outDir = path.resolve('screenshots')
fs.mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, reducedMotion: 'reduce' })
const page = await context.newPage()
const errors = []
const checks = []
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(`console: ${message.text()}`)
})
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

async function check(name, condition, detail = '') {
  checks.push({ name, ok: Boolean(condition), detail })
  if (!condition) console.error(`FAIL ${name} ${detail}`)
}

async function openTask(slug, id) {
  await page.goto(`${base}/zadania?dzial=${slug}&zadanie=${encodeURIComponent(id)}`, { waitUntil: 'networkidle' })
  await page.waitForSelector('.zadania-task-card')
  await page.waitForTimeout(300)
}

const overviewDecks = page.locator('.zadania-page .zadania-decks .zadania-deck')
const prawaDeck = () => overviewDecks.filter({ has: page.locator('.zadania-deck-title', { hasText: /^Prawo$/ }) }).first()

async function storageState() {
  return page.evaluate(() => {
    const raw = localStorage.getItem('agora-wos-zadania-v1')
    return raw ? JSON.parse(raw) : null
  })
}

/* ---------------- A. Przegląd działów ---------------- */
await page.goto(`${base}/zadania`, { waitUntil: 'networkidle' })
await page.waitForSelector('.zadania-page .zadania-decks .zadania-deck')
await page.waitForTimeout(500)

check('zadania: nagłówek strony', (await page.locator('.zadania-hero h1').innerText()).includes('Zadania maturalne'))
const sideLinks = await page.locator('.side-nav .side-link').allInnerTexts()
check('zadania: 6 pozycji w menu bocznym', sideLinks.length === 6 && sideLinks.map((t) => t.trim()).join('|') === 'Pulpit|Działy|Fiszki|Atlas|Zadania|O egzaminie', JSON.stringify(sideLinks))
check('zadania: link Zadania aktywny', (await page.locator('.side-nav .side-link.is-active').innerText()).trim() === 'Zadania')
check('zadania: 14 kolorowych kart działów w siatce 2 kolumn', (await overviewDecks.count()) === 14 && (await page.locator('.zadania-page .zadania-decks').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)) === 2, String(await overviewDecks.count()))
check('zadania: przegląd nie używa wierszy z zakładki Działy', (await page.locator('.zadania-page .section-row').count()) === 0 && (await page.locator('.zadania-page .zadania-deck-top').count()) === 14 && (await page.locator('.zadania-page .zadania-deck-num').count()) === 14)
const firstDeckStyle = await overviewDecks.first().evaluate((el) => {
  const deck = getComputedStyle(el)
  const top = getComputedStyle(el.querySelector('.zadania-deck-top'))
  const num = getComputedStyle(el.querySelector('.zadania-deck-num'))
  return { radius: parseFloat(deck.borderRadius), cols: deck.display, topBg: top.backgroundImage, numColor: num.color, overflow: deck.overflow }
})
check('zadania: karta działu ma kolorowy nagłówek i zaokrąglenia', firstDeckStyle.radius >= 20 && firstDeckStyle.cols === 'flex' && firstDeckStyle.topBg.includes('gradient') && firstDeckStyle.numColor !== 'rgb(29, 36, 32)' && firstDeckStyle.overflow === 'hidden', JSON.stringify(firstDeckStyle))
const heroText = (await page.locator('.zadania-page').textContent()) ?? ''
check('zadania: liczba 1493 zadań w hero i faktach', /1\s?493/.test(heroText) && heroText.includes('z arkuszy maturalnych CKE'))
const cardTitles = await page.locator('.zadania-page .zadania-deck .zadania-deck-title').allInnerTexts()
check(
  'zadania: kolejność działów jak na conamature.pl',
  cardTitles[0] === 'Dobro wspólne' && cardTitles[1] === 'Społeczności i wspólnoty' && cardTitles[8] === 'Prawo' && cardTitles[9] === 'Ustrój III Rzeczypospolitej' && cardTitles[13] === 'Świat po 1989 roku',
  cardTitles.join(' | '),
)
const prawaText = (await prawaDeck().innerText()).replace(/\s+/g, ' ')
check('zadania: karta Prawa ma 225 zadań, typy i status postępu', prawaText.includes('225 zadań') && prawaText.includes('otwarte 170') && prawaText.includes('zamknięte 49') && prawaText.includes('0 z 225 zadań'), prawaText.slice(0, 200))
await page.screenshot({ path: path.join(outDir, 'zadania-desktop-przeglad.png') })

/* ---------------- B. Lista zadań działu (Prawo) ---------------- */
await prawaDeck().click()
await page.waitForSelector('.zadania-tcard')
await page.waitForTimeout(350)
check('dział: adres z parametrem dzial=prawo', page.url().includes('dzial=prawo'), page.url())
check('dział: duży nagłówek hero Prawo z opisem i tagami', (await page.locator('.zadania-section-hero h1').innerText()) === 'Prawo' && (await page.locator('.zadania-section-hero').innerText()).includes('225 zadań') && (await page.locator('.zadania-section-tags span').count()) >= 4)
check('dział: pierścień postępu w hero pokazuje 0% i 0 z 225 zadań', (await page.locator('.zadania-ring-value').innerText()) === '0%' && (await page.locator('.zadania-ring-caption').innerText()).includes('0 z 225 zadań zrobionych'), await page.locator('.zadania-ring-caption').innerText())
check('dział: nagłówek i 225 zadań w liczniku', (await page.locator('.zadania-count').innerText()) === 'Wszystkie zadania: 225')
check('dział: pierwsza strona siatki ma 30 kart zadań', (await page.locator('.zadania-tcard').count()) === 30, String(await page.locator('.zadania-tcard').count()))
const tasksGridCols = await page.locator('.zadania-tasks').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)
check('dział: zadania w dwukolumnowej siatce nowoczesnych kart', tasksGridCols === 2, String(tasksGridCols))
const firstTaskCard = await page.locator('.zadania-tcard').first().evaluate((el) => {
  const card = getComputedStyle(el)
  return { radius: parseFloat(card.borderRadius), pad: parseFloat(card.paddingTop), numBg: getComputedStyle(el.querySelector('.zadania-tcard-num')).backgroundColor, cta: el.querySelector('.zadania-tcard-cta')?.textContent ?? '' }
})
check('dział: karta zadania ma numer, punktację, typ i akcję „Rozwiąż zadanie”', firstTaskCard.radius >= 16 && firstTaskCard.pad >= 14 && firstTaskCard.cta.includes('Rozwiąż zadanie'), JSON.stringify(firstTaskCard))
const filterTexts = (await page.locator('.zadania-filter').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim())
check('dział: filtry typów (225 / 170 / 49 / 6)', filterTexts.join('|') === 'Wszystkie 225|Otwarte 170|Zamknięte 49|Wybór z uzasadnieniem 6', filterTexts.join('|'))
await page.screenshot({ path: path.join(outDir, 'zadania-desktop-dzial.png') })

await page.locator('.zadania-filter', { hasText: 'Zamknięte' }).click()
await page.waitForTimeout(250)
check('dział: filtr Zamknięte zawęża do 49 zadań', (await page.locator('.zadania-count').innerText()) === 'Znaleziono 49 zadań z 225', await page.locator('.zadania-count').innerText())
check('dział: pozycje po filtrze mają plakietkę zamknięte', (await page.locator('.zadania-tcard .zadania-pill--zamkniete').count()) === (await page.locator('.zadania-tcard').count()))
await page.locator('.zadania-filter', { hasText: 'Wszystkie' }).click()
await page.waitForTimeout(200)

await page.locator('.zadania-search input').fill('konstytucja')
await page.waitForTimeout(300)
const searchCountText = await page.locator('.zadania-count').innerText()
const searchMatch = searchCountText.match(/^Znaleziono (\d+) (?:zadanie|zadania|zadań) z 225$/)
check('dział: wyszukiwanie „konstytucja” znajduje zadania', Boolean(searchMatch) && Number(searchMatch[1]) > 0 && Number(searchMatch[1]) < 225, searchCountText)
await page.locator('.zadania-search input').fill('zzzzqqq')
await page.waitForTimeout(300)
check('dział: brak wyników pokazuje komunikat i przycisk czyszczenia', (await page.locator('.zadania-empty').count()) === 1 && (await page.locator('.zadania-empty').innerText()).includes('Brak zadań'))
await page.locator('.zadania-empty button').click()
await page.waitForTimeout(300)
check('dział: czyszczenie filtrów przywraca 225 zadań', (await page.locator('.zadania-count').innerText()) === 'Wszystkie zadania: 225' && (await page.locator('.zadania-tcard').count()) === 30)

await page.locator('.zadania-more').click()
await page.waitForTimeout(250)
check('dział: Pokaż więcej doładowuje kolejne 30 zadań', (await page.locator('.zadania-tcard').count()) === 60, String(await page.locator('.zadania-tcard').count()))
check('dział: przycisk Pokazuje pozostałe zadania', (await page.locator('.zadania-more').innerText()).includes('pozostało 165'))

/* ---------------- C. Pojedyncze zadanie, rozwiązanie, postęp ---------------- */
await page.locator('.zadania-tcard').first().click()
await page.waitForSelector('.zadania-task-card')
await page.waitForTimeout(350)
check('zadanie: adres z parametrem zadanie=', page.url().includes('zadanie=wos-') && page.url().includes('dzial=prawo'), page.url())
check('zadanie: nagłówek i numer', (await page.locator('.zadania-task-head h1').innerText()) === 'Zadanie 8')
const paperText = await page.locator('.zadania-task-card .tz-paper').innerText()
check('zadanie: treść z materiałem źródłowym i lukami', paperText.includes('Wybrane przepisy prawa') && paperText.includes('Przepis 1.') && (await page.locator('.zadania-task-card .tz-gap').count()) === 2)
check('zadanie: brak odnośnika „Pokaż klucz CKE”', !(await page.locator('.zadania-page').innerText()).includes('Pokaż klucz CKE'))
check('zadanie: rozwiązanie jest zwinięte (details bez open)', !(await page.locator('.zadania-solution').evaluate((el) => el.hasAttribute('open'))) && (await page.locator('.zadania-solution summary').innerText()).includes('Pokaż rozwiązanie'))
check('zadanie: przycisk „Oznacz jako zrobione”', (await page.locator('.zadania-answer-actions button').innerText()).includes('Oznacz jako zrobione'))

await page.locator('.zadania-solution summary').click()
await page.waitForTimeout(300)
check('rozwiązanie: rozwija się po kliknięciu', await page.locator('.zadania-solution').evaluate((el) => el.hasAttribute('open')))
const solutionText = (await page.locator('.zadania-solution').textContent()) ?? ''
check(
  'rozwiązanie: kroki, odpowiedź, punktacja i najczęstszy błąd',
  (await page.locator('.zadania-steps li').count()) >= 2 &&
    solutionText.includes('Odpowiedź') &&
    solutionText.includes('administracyjne') &&
    solutionText.includes('Za co są punkty') &&
    solutionText.includes('Najczęstszy błąd') &&
    solutionText.includes('conamature.pl'),
  solutionText.slice(0, 120),
)
await page.locator('.zadania-solution').scrollIntoViewIfNeeded()
await page.waitForTimeout(250)
await page.screenshot({ path: path.join(outDir, 'zadania-desktop-rozwiązanie.png') })

// odpowiedź nie jest zapisywana w localStorage
const testAnswer = 'Moja odpowiedź testowa 123'
await page.locator('.zadania-answer-input').fill(testAnswer)
await page.waitForTimeout(150)
check('odpowiedź: licznik znaków działa', (await page.locator('.zadania-answer-foot').innerText()).includes(`${[...testAnswer].length} / 6000 znaków`), await page.locator('.zadania-answer-foot').innerText())
check('odpowiedź: nie zapisuje się w localStorage', (await storageState()) === null, JSON.stringify(await storageState()))
await page.reload({ waitUntil: 'networkidle' })
await page.waitForSelector('.zadania-task-card')
await page.waitForTimeout(300)
check('odpowiedź: po odświeżeniu pole jest puste', (await page.locator('.zadania-answer-input').inputValue()) === '')
check('odpowiedź: po odświeżeniu nadal „Do zrobienia”', (await page.locator('.zadania-task-state').innerText()).trim() === 'Do zrobienia')

// znacznik „zrobione” zapisuje się
await page.locator('.zadania-answer-actions button').click()
await page.waitForTimeout(300)
check('zrobione: przycisk zmienia stan i etykietę', (await page.locator('.zadania-task-state').innerText()).trim() === 'Zrobione' && (await page.locator('.zadania-answer-actions button').innerText()).includes('Zrobione — cofnij'))
const stored = await storageState()
check(
  'zrobione: localStorage trzyma tylko done i sections (bez answers)',
  Boolean(stored) && Array.isArray(stored.done) && stored.done.includes('wos-2026-06-d-pr-f23-8') && stored.sections?.['wos-2026-06-d-pr-f23-8'] === 'prawo' && !('answers' in stored),
  JSON.stringify(stored),
)
await page.reload({ waitUntil: 'networkidle' })
await page.waitForSelector('.zadania-task-card')
await page.waitForTimeout(300)
check('zrobione: stan przetrwał odświeżenie', (await page.locator('.zadania-task-state').innerText()).trim() === 'Zrobione')
await page.screenshot({ path: path.join(outDir, 'zadania-desktop-zadanie.png') })

// powrót do listy działu i przeglądu — postęp
await page.locator('.zadania-topline .study-back').click()
await page.waitForSelector('.zadania-tcard')
await page.waitForTimeout(350)
check('postęp: lista działu pokazuje 1 z 225 zrobionych', (await page.locator('.zadania-ring-caption').innerText()).includes('1 z 225 zadań zrobionych') && (await page.locator('.zadania-tcard.is-done').count()) === 1, await page.locator('.zadania-ring-caption').innerText())
await page.locator('.zadania-topline .study-back').click()
await page.waitForSelector('.zadania-page .zadania-decks .zadania-deck')
await page.waitForTimeout(300)
const prawaProgress = (await prawaDeck().innerText()).replace(/\s+/g, ' ')
check('postęp: karta Prawa w przeglądzie pokazuje „w toku · 1 z 225 zadań”', prawaProgress.includes('w toku · 1 z 225 zadań') && (await prawaDeck().locator('.zadania-deck-status').innerText()).includes('w toku · 1 z 225 zadań'), prawaProgress.slice(0, 200))
check('postęp: kafelek „zrobione” w przeglądzie pokazuje 1', (await page.locator('.zadania-facts .exam-fact').nth(3).innerText()).includes('1'))

/* ---------------- D. Różne typy zadań ---------------- */
await openTask('spolecznosci-i-wspolnoty', 'wos-2026-06-d-pr-f23-3.1')
const options = await page.locator('.zadania-task-card ol.opts li').allInnerTexts()
check('zadanie zamknięte: 4 odpowiedzi A–D', options.length === 4 && ['A', 'B', 'C', 'D'].every((letter, index) => options[index].trim().startsWith(letter)), JSON.stringify(options))
await page.locator('.zadania-solution summary').click()
await page.waitForTimeout(250)
check('zadanie zamknięte: rozwiązanie podaje poprawną odpowiedź (C)', (await page.locator('.zadania-sol-answer .tz-paper').innerText()).trim() === 'C', await page.locator('.zadania-sol-answer').innerText())
await page.locator('.zadania-solution').screenshot({ path: path.join(outDir, 'zadania-desktop-rozwiązanie-zamkniete.png') })

await openTask('spolecznosci-i-wspolnoty', 'wos-2026-06-d-pr-f23-11.3')
check('zadanie z tabelą: tabela ma 4 wiersze danych', (await page.locator('.zadania-task-card table tbody tr').count()) === 4 && (await page.locator('.zadania-task-card .table-wrap').count()) === 1)
check('zadanie z tabelą: 2 luki w odpowiedzi', (await page.locator('.zadania-task-card .tz-gap').count()) === 2)
await page.locator('.zadania-task-card').screenshot({ path: path.join(outDir, 'zadania-desktop-tabela.png') })

await openTask('dobro-wspolne', 'wos-2024-12-r-pr-f23-3.1')
await page.waitForTimeout(900)
const img = await page.evaluate(() => {
  const image = document.querySelector('.zadania-task-card img.tz-fig')
  return image ? { src: image.getAttribute('src'), ok: image.complete && image.naturalWidth > 50, w: image.naturalWidth } : null
})
check('zadanie z obrazkiem: wykres wczytany z /zadania-img/', Boolean(img) && img.ok && img.src.includes('/zadania-img/'), JSON.stringify(img))
await page.locator('.zadania-task-card').screenshot({ path: path.join(outDir, 'zadania-desktop-obrazek.png') })

await openTask('prawo', 'wos-2025-05-g-pr-f15-15')
await page.locator('.zadania-solution summary').click()
await page.waitForTimeout(300)
check('rozwiązanie z matematyką: MathML zamiast KaTeX', (await page.locator('.zadania-solution .tz-math').count()) >= 1 && (await page.locator('.zadania-solution .katex, .zadania-solution .katex-html').count()) === 0)
check('rozwiązanie z matematyką: treść obliczeń', (await page.locator('.zadania-solution').innerText()).includes('360') && (await page.locator('.zadania-solution').innerText()).includes('180'))
await page.locator('.zadania-solution').screenshot({ path: path.join(outDir, 'zadania-desktop-rozwiązanie-matematyka.png') })

// pager poprzednie/następne
await openTask('prawo', 'wos-2026-06-d-pr-f23-8')
const beforeNext = await page.locator('.zadania-task-head h1').innerText()
await page.locator('.zadania-pager-link--next').click()
await page.waitForTimeout(500)
const afterNext = await page.locator('.zadania-task-head h1').innerText()
check('zadanie: pager „Następne zadanie” zmienia zadanie', beforeNext !== afterNext && page.url().includes('zadanie='), `${beforeNext} -> ${afterNext}`)

// błędne adresy
await page.goto(`${base}/zadania?dzial=nie-ma-takiego`, { waitUntil: 'networkidle' })
await page.waitForSelector('.zadania-state')
check('błędny dział: komunikat i powrót do listy', (await page.locator('.zadania-state').innerText()).includes('Nie znaleziono działu'))
await page.goto(`${base}/zadania?dzial=prawo&zadanie=nie-ma-takiego`, { waitUntil: 'networkidle' })
await page.waitForSelector('.zadania-state')
check('błędne zadanie: komunikat i powrót do listy', (await page.locator('.zadania-state').innerText()).includes('Nie znaleziono zadania'))
await context.close()

/* ---------------- E. Mobile ---------------- */
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: 'reduce' })
const mp = await mctx.newPage()
const mErrors = []
mp.on('console', (message) => {
  if (message.type() === 'error') mErrors.push(`mobile console: ${message.text()}`)
})
mp.on('pageerror', (error) => mErrors.push(`mobile pageerror: ${error.message}`))
const mchecks = []
async function mcheck(name, condition, detail = '') {
  mchecks.push({ name, ok: Boolean(condition), detail })
  if (!condition) console.error(`FAIL ${name} ${detail}`)
}

await mp.goto(`${base}/zadania`, { waitUntil: 'networkidle' })
await mp.waitForSelector('.zadania-page .zadania-decks .zadania-deck')
await mp.waitForTimeout(500)
let overflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
mcheck('mobile: brak poziomego przewijania strony (390 px)', overflow <= 0, `overflow=${overflow}`)
const mobileNav = (await mp.locator('.mobile-nav .mobile-link').allInnerTexts()).map((t) => t.trim())
mcheck('mobile: 6 pozycji dolnej nawigacji', mobileNav.join('|') === 'Pulpit|Działy|Fiszki|Atlas|Zadania|Egzamin', mobileNav.join('|'))
mcheck('mobile: Zadania aktywne w dolnej nawigacji', (await mp.locator('.mobile-nav .mobile-link.is-active').innerText()).trim() === 'Zadania')
const navInfo = await mp.locator('.mobile-nav .mobile-link').evaluateAll((els) => els.map((el) => ({ h: Math.round(el.getBoundingClientRect().height), w: Math.round(el.getBoundingClientRect().width), right: Math.round(el.getBoundingClientRect().right) })))
mcheck('mobile: 6 pozycji nawigacji mieści się i ma ≥44 px wysokości', navInfo.every((item) => item.h >= 44 && item.w >= 40 && item.right <= 390), JSON.stringify(navInfo))
await mp.screenshot({ path: path.join(outDir, 'zadania-mobile-przeglad.png') })

await mp.goto(`${base}/zadania?dzial=prawo`, { waitUntil: 'networkidle' })
await mp.waitForSelector('.zadania-tcard')
await mp.waitForTimeout(400)
overflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
mcheck('mobile: lista działu bez poziomego przewijania', overflow <= 0, `overflow=${overflow}`)
const mobileTargets = await mp.evaluate(() => {
  const els = [...document.querySelectorAll('.zadania-filter, .zadania-search, .zadania-tcard, .zadania-topline .study-back')]
  return els.map((el) => ({ cls: el.className.split(' ')[0], h: Math.round(el.getBoundingClientRect().height) }))
})
mcheck('mobile: filtry, wyszukiwarka i pozycje listy mają ≥44 px', mobileTargets.every((item) => item.h >= 44), JSON.stringify(mobileTargets.filter((item) => item.h < 44)))
await mp.screenshot({ path: path.join(outDir, 'zadania-mobile-dzial.png') })

await mp.goto(`${base}/zadania?dzial=prawo&zadanie=wos-2026-06-d-pr-f23-8`, { waitUntil: 'networkidle' })
await mp.waitForSelector('.zadania-task-card')
await mp.waitForTimeout(400)
overflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
mcheck('mobile: widok zadania bez poziomego przewijania', overflow <= 0, `overflow=${overflow}`)
await mp.locator('.zadania-solution summary').scrollIntoViewIfNeeded()
await mp.locator('.zadania-solution summary').click()
await mp.waitForTimeout(350)
const solutionTargets = await mp.evaluate(() => {
  const els = [...document.querySelectorAll('.zadania-answer-actions button, .zadania-solution summary, .zadania-pager-link, .zadania-task-source a')]
  return els.map((el) => ({ cls: String(el.className).split(' ')[0] || el.tagName, h: Math.round(el.getBoundingClientRect().height) }))
})
mcheck('mobile: przyciski i linki zadania mają ≥44 px', solutionTargets.length >= 4 && solutionTargets.every((item) => item.h >= 44), JSON.stringify(solutionTargets))
mcheck('mobile: rozwinięte rozwiązanie widoczne', await mp.locator('.zadania-solution').evaluate((el) => el.hasAttribute('open')) && (await mp.locator('.zadania-steps li').count()) >= 2)
await mp.locator('.zadania-solution').scrollIntoViewIfNeeded()
await mp.waitForTimeout(300)
await mp.screenshot({ path: path.join(outDir, 'zadania-mobile-rozwiązanie.png') })

await mp.setViewportSize({ width: 320, height: 700 })
await mp.waitForTimeout(400)
overflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
mcheck('mobile: brak poziomego przewijania przy 320 px (zadanie)', overflow <= 0, `overflow=${overflow}`)
await mp.goto(`${base}/zadania`, { waitUntil: 'networkidle' })
await mp.waitForSelector('.zadania-page .zadania-decks .zadania-deck')
await mp.waitForTimeout(400)
overflow = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
mcheck('mobile: brak poziomego przewijania przy 320 px (przegląd)', overflow <= 0, `overflow=${overflow}`)
const nav320 = await mp.locator('.mobile-nav .mobile-link').evaluateAll((els) => els.map((el) => ({ h: Math.round(el.getBoundingClientRect().height), w: Math.round(el.getBoundingClientRect().width), right: Math.round(el.getBoundingClientRect().right) })))
mcheck('mobile: 6 pozycji nawigacji mieści się przy 320 px i ma ≥44 px', nav320.length === 6 && nav320.every((item) => item.h >= 44 && item.right <= 320), JSON.stringify(nav320))
await mctx.close()

errors.push(...mErrors)
const failed = [...checks, ...mchecks].filter((item) => !item.ok)
const summary = { passed: checks.length + mchecks.length - failed.length, failed: failed.length, errors, failures: failed }
fs.writeFileSync(path.join(outDir, 'verify-zadania-report.json'), JSON.stringify(summary, null, 2))
console.log(JSON.stringify(summary, null, 2))
await browser.close()
process.exit(failed.length || errors.length ? 1 : 0)
