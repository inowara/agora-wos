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

async function shot(name) {
  await page.waitForTimeout(350)
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: false })
}

async function fillCounts(selector) {
  return page.evaluate((sel) => {
    const counts = {}
    for (const el of document.querySelectorAll(sel)) {
      const fill = el.getAttribute('fill') ?? ''
      counts[fill] = (counts[fill] ?? 0) + 1
    }
    return counts
  }, selector)
}

async function clickByTitle(selector, text, startsWith = false) {
  return page.evaluate(
    ({ sel, target, prefix }) => {
      const el = [...document.querySelectorAll(sel)].find((node) => {
        const title = node.querySelector('title')?.textContent ?? ''
        return prefix ? title.startsWith(target) : title.includes(target)
      })
      if (!el) return false
      el.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      return true
    },
    { sel: selector, target: text, prefix: startsWith },
  )
}

async function waitForPaths() {
  await page.waitForFunction(() => document.querySelectorAll('.atlas-country').length > 20, null, { timeout: 10000 })
}

async function selectTab(id) {
  await page.locator(`#atlas-tab-${id}`).click()
  await page.waitForTimeout(300)
}

async function openMembers() {
  const open = await page.locator('.atlas-members').evaluate((el) => el.hasAttribute('open'))
  if (!open) await page.locator('.atlas-members summary').click()
  await page.waitForTimeout(150)
}

async function membersToggleInfo() {
  return page.locator('.atlas-members-icon').evaluate((el) => {
    const circle = el.getBoundingClientRect()
    const visible = [...el.querySelectorAll('svg')].filter((svg) => getComputedStyle(svg).display !== 'none')
    const icon = visible[0]?.getBoundingClientRect()
    const plus = el.querySelector('.atlas-icon-plus')
    const minus = el.querySelector('.atlas-icon-minus')
    return {
      icons: visible.length,
      plusShown: plus ? getComputedStyle(plus).display !== 'none' : false,
      minusShown: minus ? getComputedStyle(minus).display !== 'none' : false,
      dx: icon ? Math.abs(icon.x + icon.width / 2 - (circle.x + circle.width / 2)) : 99,
      dy: icon ? Math.abs(icon.y + icon.height / 2 - (circle.y + circle.height / 2)) : 99,
      circle: `${Math.round(circle.width)}x${Math.round(circle.height)}`,
    }
  })
}

/* ---------------- A. Desktop: strona i nawigacja ---------------- */
await page.goto(`${base}/atlas`, { waitUntil: 'networkidle' })
await page.waitForSelector('.atlas-powiat')
await page.waitForTimeout(500)

await check('atlas: nagłówek strony', (await page.locator('.atlas-hero h1').innerText()).includes('Świat i Polska'))
const sideLinks = await page.locator('.side-nav .side-link').allInnerTexts()
await check('atlas: 6 pozycji w menu bocznym', sideLinks.length === 6 && sideLinks.map((t) => t.trim()).join('|') === 'Pulpit|Działy|Fiszki|Atlas|Zadania|O egzaminie', JSON.stringify(sideLinks))
await check('atlas: link Atlas aktywny', (await page.locator('.side-nav .side-link.is-active').innerText()).trim() === 'Atlas')
await check('atlas: 8 zakładek map', (await page.locator('.atlas-tab').count()) === 8)
await check('atlas: aktywna zakładka Wyznania w Polsce', (await page.locator('.atlas-tab[aria-selected="true"]').innerText()).includes('Wyznania w Polsce'))

// klawiatura na zakładkach
await page.locator('#atlas-tab-wyznania').focus()
await page.keyboard.press('ArrowRight')
await page.waitForTimeout(250)
await check('atlas: strzałka w prawo przełącza na Języki pomocnicze', (await page.locator('.atlas-tab[aria-selected="true"]').innerText()).includes('Języki pomocnicze'))
await page.keyboard.press('ArrowRight')
await page.waitForTimeout(250)
await check('atlas: kolejna strzałka w prawo przełącza na UE', (await page.locator('.atlas-tab[aria-selected="true"]').innerText()).includes('Unia Europejska'))
await page.keyboard.press('Home')
await page.waitForTimeout(250)
await check('atlas: Home wraca na Wyznania', (await page.locator('.atlas-tab[aria-selected="true"]').innerText()).includes('Wyznania w Polsce'))

/* ---------------- B. Mapa wyznaniowa ---------------- */
await check('wyznania: 380 powiatów na mapie', (await page.locator('.atlas-powiat').count()) === 380, String(await page.locator('.atlas-powiat').count()))
const catholicFills = await fillCounts('.atlas-powiat')
await check(
  'wyznania: rozkład klas katolicyzmu zgodny z GUS (149/139/73/17/1/1)',
  [catholicFills['#7f2f1c'], catholicFills['#a3452c'], catholicFills['#c56a48'], catholicFills['#dd9a78'], catholicFills['#efc6ad'], catholicFills['#f8e7da']].join(',') === '149,139,73,17,1,1',
  JSON.stringify(catholicFills),
)
check('wyznania: legenda ma 6 klas + 1 wpisów', (await page.locator('.atlas-legend .atlas-legend-row').count()) === 6, String(await page.locator('.atlas-legend .atlas-legend-row').count()))
await page.getByRole('button', { name: 'Mniejszości', exact: true }).click()
await page.waitForTimeout(300)
const minorityFills = await fillCounts('.atlas-powiat')
const coloredMinorities = Object.entries(minorityFills).filter(([fill]) => fill !== '#e9e1d2').reduce((sum, [, count]) => sum + count, 0)
await check('wyznania: 34 powiaty z mniejszością ≥ 1%', coloredMinorities === 34, JSON.stringify(minorityFills))
await check('wyznania: 5 punktów na mapie mniejszości', (await page.locator('.atlas-religion-marker').count()) === 5)
await check('wyznania: 7 wpisów legendy mniejszości (6 kategorii + tło)', (await page.locator('.atlas-legend .atlas-legend-row').count()) === 7)
await clickByTitle('.atlas-powiat', 'hajnowski')
await page.waitForTimeout(250)
const hajnowski = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('wyznania: po kliknięciu hajnowskiego panel pokazuje dane', hajnowski.includes('powiat hajnowski') && hajnowski.includes('Podlaskie') && hajnowski.includes('29,80%') && hajnowski.includes('53,9%') && hajnowski.includes('Kościół Prawosławny'), hajnowski)
await check('wyznania: wybrany powiat ma obramowanie', (await page.locator('.atlas-powiat.is-selected').count()) === 1)
await page.locator('.atlas-panel').scrollIntoViewIfNeeded()
await page.waitForTimeout(300)
await page.screenshot({ path: path.join(outDir, 'atlas-desktop-wyznania.png') })

// Regresja: karta mapy wyznaniowej nie może być przyklejona (sticky), bo przy przewijaniu nachodziłaby
// na sekcję „Gdzie szukać mniejszości wyznaniowych?” znajdującą się pod mapą.
const religionCardPosition = await page.evaluate(() => getComputedStyle(document.querySelector('.atlas-map-card')).position)
let religionOverlap = -Infinity
for (const block of ['start', 'center', 'end']) {
  await page.evaluate((align) => document.querySelector('.atlas-places').scrollIntoView({ block: align }), block)
  await page.waitForTimeout(120)
  const overlap = await page.evaluate(() => {
    const map = document.querySelector('.atlas-map-card').getBoundingClientRect()
    const places = document.querySelector('.atlas-places').getBoundingClientRect()
    return Math.min(map.bottom, places.bottom) - Math.max(map.top, places.top)
  })
  religionOverlap = Math.max(religionOverlap, overlap)
}
check(
  'wyznania: przy przewijaniu mapa nie nachodzi na sekcję „Gdzie szukać mniejszości wyznaniowych”',
  religionCardPosition !== 'sticky' && religionOverlap <= 1,
  `position=${religionCardPosition}, overlap=${Math.round(religionOverlap)}px`,
)
await page.locator('.atlas-panel').scrollIntoViewIfNeeded()
await page.waitForTimeout(150)

/* ---------------- B2. Języki pomocnicze ---------------- */
await selectTab('jezyki')
await page.waitForSelector('.atlas-powiat')
await page.waitForTimeout(600)
const langFills = await fillCounts('.atlas-powiat')
check(
  'języki: 380 powiatów, 13 z językiem pomocniczym (niemiecki 7, białoruski 2, kaszubski 3, litewski 1)',
  (await page.locator('.atlas-powiat').count()) === 380 && langFills['#e9e1d2'] === 367 && langFills['#2d5f8b'] === 7 && langFills['#6a4c93'] === 2 && langFills['#2f7f7a'] === 3 && langFills['#b0527a'] === 1,
  JSON.stringify(langFills),
)
check('języki: legenda ma 4 języki + tło', (await page.locator('.atlas-legend .atlas-legend-row').count()) === 5)
const langLegend = (await page.locator('.atlas-legend').innerText()).replace(/\s+/g, ' ')
check(
  'języki: legenda podaje liczby gmin i powiatów',
  langLegend.includes('Język niemiecki') && langLegend.includes('22 gminy · 7 powiatów') && langLegend.includes('Język białoruski') && langLegend.includes('5 gmin · 2 powiaty') && langLegend.includes('Język kaszubski') && langLegend.includes('5 gmin · 3 powiaty') && langLegend.includes('Język litewski') && langLegend.includes('1 gmina · 1 powiat'),
  langLegend.slice(0, 260),
)
check('języki: karta mapy i statystyka w panelu', (await page.locator('.atlas-map-card').innerText()).includes('Języki pomocnicze') && (await page.locator('.atlas-stat').innerText()).includes('33 gminy'))
await clickByTitle('.atlas-powiat', 'powiat hajnowski')
await page.waitForTimeout(250)
let langSelected = (await page.locator('.atlas-selected').innerText()).replace(/\s+/g, ' ')
check(
  'języki: powiat hajnowski — białoruski, 4 gminy i daty wpisu',
  langSelected.includes('powiat hajnowski') && langSelected.includes('Podlaskie') && langSelected.includes('Język białoruski') && langSelected.includes('4 gminy') && langSelected.includes('Hajnówka (gmina miejska)') && langSelected.includes('Czyże') && langSelected.includes('Narewka') && langSelected.includes('3 grudnia 2007') && langSelected.includes('28 maja 2010'),
  langSelected.slice(0, 260),
)
await page.screenshot({ path: path.join(outDir, 'atlas-desktop-jezyki.png') })
await openMembers()
check('języki: lista powiatów ma 13 pozycji', (await page.locator('.atlas-members-count').innerText()) === '13' && (await page.locator('.atlas-member-chip').count()) === 13)
await page.locator('.atlas-member-chip', { hasText: 'sejneński' }).click()
await page.waitForTimeout(250)
langSelected = (await page.locator('.atlas-selected').innerText()).replace(/\s+/g, ' ')
check('języki: wybór z listy — powiat sejneński, Puńsk, litewski', langSelected.includes('powiat sejneński') && langSelected.includes('Puńsk') && langSelected.includes('Język litewski') && langSelected.includes('25 maja 2006'), langSelected.slice(0, 220))
await page.locator('.atlas-members summary').click()
await page.waitForTimeout(150)
const nonAuxClicked = await page.evaluate(() => {
  const el = [...document.querySelectorAll('.atlas-powiat')].find((node) => (node.querySelector('title')?.textContent ?? '').includes('brak języka pomocniczego'))
  el?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  return Boolean(el)
})
await page.waitForTimeout(250)
langSelected = (await page.locator('.atlas-selected').innerText()).replace(/\s+/g, ' ')
check('języki: powiat bez języka pomocniczego pokazuje komunikat', nonAuxClicked && langSelected.includes('Brak języka pomocniczego'), langSelected.slice(0, 160))
await page.locator('.atlas-panel').scrollIntoViewIfNeeded()
await page.waitForTimeout(150)

/* ---------------- C. Organizacje ---------------- */
await selectTab('ue')
await waitForPaths()
const ueFills = await fillCounts('.atlas-country')
check('UE: 27 państw na mapie', ueFills['#2d5f8b'] === 27, JSON.stringify(ueFills))
check('UE: legenda 2 pozycje', (await page.locator('.atlas-legend .atlas-legend-row').count()) === 2)
check('UE: lista państw ma 27 pozycji', (await page.locator('.atlas-members-count').innerText()) === '27')
const toggleClosed = await membersToggleInfo()
check(
  'atlas: zwinięta lista państw ma wycentrowany znak „+” w kółku',
  toggleClosed.plusShown && !toggleClosed.minusShown && toggleClosed.icons === 1 && toggleClosed.dx < 0.6 && toggleClosed.dy < 0.6 && toggleClosed.circle === '20x20',
  JSON.stringify(toggleClosed),
)
await clickByTitle('.atlas-country', 'Ukraina —', true)
await page.waitForTimeout(200)
let selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('UE: kliknięcie poza organizacją pokazuje status i ciekawostkę', selected.includes('Ukraina') && selected.includes('poza Unią Europejską') && selected.includes('kandydat'), selected)
await clickByTitle('.atlas-country', 'Polska —', true)
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('UE: Polska — członek od 1 maja 2004', selected.includes('Polska') && selected.includes('państwo członkowskie UE') && selected.includes('1 maja 2004'), selected)
await openMembers()
const toggleOpen = await membersToggleInfo()
check(
  'atlas: rozwinięta lista państw ma wycentrowany znak „−” w kółku',
  toggleOpen.minusShown && !toggleOpen.plusShown && toggleOpen.icons === 1 && toggleOpen.dx < 0.6 && toggleOpen.dy < 0.6,
  JSON.stringify(toggleOpen),
)
check('UE: rozwinięta lista ma 27 przycisków', (await page.locator('.atlas-member-chip').count()) === 27)
await page.locator('.atlas-member-chip', { hasText: 'Chorwacja' }).click()
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('UE: wybór z listy państw działa', selected.includes('Chorwacja') && selected.includes('1 lipca 2013'), selected)
await shot('atlas-desktop-ue')

await selectTab('nato')
await waitForPaths()
const natoFills = await fillCounts('.atlas-country')
// 31 państw widocznych na mapie Europy — Stany Zjednoczone są poza kadrem (32. członek jest na liście).
check('NATO: 31 państw na mapie Europy (USA poza kadrem)', natoFills['#245447'] === 31, JSON.stringify(natoFills))
check('NATO: lista państw ma 32 pozycje', (await page.locator('.atlas-members-count').innerText()) === '32')
await openMembers()
check('NATO: na liście jest 32 przycisków państw', (await page.locator('.atlas-member-chip').count()) === 32)
await page.locator('.atlas-member-chip', { hasText: 'Stany Zjednoczone' }).click()
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('NATO: USA z listy — członek założyciel poza kadrem mapy', selected.includes('Stany Zjednoczone') && selected.includes('państwo członkowskie NATO') && selected.includes('założyciel'), selected)
await clickByTitle('.atlas-country', 'Polska —', true)
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('NATO: Polska — członek od 12 marca 1999', selected.includes('Polska') && selected.includes('państwo członkowskie NATO') && selected.includes('12 marca 1999'), selected)
await page.locator('.atlas-members summary').click()
await page.waitForTimeout(150)
await shot('atlas-desktop-nato')

await selectTab('obwe')
await waitForPaths()
const osceFills = await fillCounts('.atlas-country')
check('OBWE: 57 państw na mapie', osceFills['#96602b'] === 57, JSON.stringify(osceFills))
check('OBWE: lista państw ma 57 pozycji', (await page.locator('.atlas-members-count').innerText()) === '57')
check('OBWE: liczba punktów Polski na mapie świata', (await page.locator('.atlas-poland-marker').count()) === 1)
await shot('atlas-desktop-obwe')

await selectTab('onz')
await waitForPaths()
const unFills = await fillCounts('.atlas-country')
check('ONZ: 193 państwa na mapie (w tym Australia z terytorium zależnym)', unFills['#2a6f97'] === 193, JSON.stringify(unFills))
check('ONZ: lista państw ma 193 pozycje', (await page.locator('.atlas-members-count').innerText()) === '193', await page.locator('.atlas-members-count').innerText())
await openMembers()
const unChips = await page.locator('.atlas-member-chip').allInnerTexts()
check('ONZ: na liście jest Tuvalu i Macedonia Północna', unChips.some((t) => t.trim() === 'Tuvalu') && unChips.some((t) => t.trim() === 'Macedonia Północna'))
check('ONZ: na liście nie ma Watykanu ani Kosowa', !unChips.some((t) => t.includes('Watykan')) && !unChips.some((t) => t.includes('Kosowo')))
await clickByTitle('.atlas-country', 'Watykan —', true)
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('ONZ: Watykan to stały obserwator', selected.includes('Watykan') && selected.includes('poza ONZ') && selected.includes('obserwator'), selected)
await page.locator('.atlas-panel').scrollIntoViewIfNeeded()
await page.waitForTimeout(250)
await page.screenshot({ path: path.join(outDir, 'atlas-desktop-onz.png') })

await selectTab('rb-onz')
await waitForPaths()
const unscFills = await fillCounts('.atlas-country')
check(
  'RB ONZ: 5 stałych + 5 niestałych (do 2027) + 5 niestałych (do 2026)',
  unscFills['#a3452c'] === 5 && unscFills['#d28a3c'] === 5 && unscFills['#e7bd7a'] === 5,
  JSON.stringify(unscFills),
)
check('RB ONZ: legenda ma 4 pozycje', (await page.locator('.atlas-legend .atlas-legend-row').count()) === 4)
check('RB ONZ: lista państw ma 15 pozycji', (await page.locator('.atlas-members-count').innerText()) === '15')
await clickByTitle('.atlas-country', 'Polska —', true)
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('RB ONZ: Polska poza Radą (niestały członek w latach 2018–2019)', selected.includes('Polska') && selected.includes('poza Radą Bezpieczeństwa'), selected)
await clickByTitle('.atlas-country', 'Chiny —', true)
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('RB ONZ: Chiny to stały członek z prawem weta', selected.includes('Chiny') && selected.includes('prawo weta'), selected)
await shot('atlas-desktop-rb-onz')

/* ---------------- D. Instytucje ---------------- */
await selectTab('instytucje')
await page.waitForSelector('.atlas-pin-group')
await page.waitForTimeout(500)
check('instytucje: 10 punktów miast na mapie', (await page.locator('.atlas-pin-group').count()) === 10)
check('instytucje: 11 przycisków miast (z Nowym Jorkiem)', (await page.locator('.atlas-city-chip').count()) === 11)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('instytucje: domyślnie wybrana Bruksela (KE + NATO)', selected.includes('Bruksela') && selected.includes('Komisja Europejska') && selected.includes('Kwatera Główna NATO'), selected)
await page.locator('.atlas-city-chip', { hasText: 'Haga' }).click()
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('instytucje: Haga — MTS i MTK', selected.includes('Haga') && selected.includes('Międzynarodowy Trybunał Sprawiedliwości') && selected.includes('Międzynarodowy Trybunał Karny'), selected)
const pinCity = await page.evaluate(() => {
  const pin = [...document.querySelectorAll('.atlas-pin-group')].find((group) => group.querySelector('.atlas-pin-label')?.textContent === 'Wiedeń')?.querySelector('.atlas-pin')
  pin?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  return Boolean(pin)
})
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('instytucje: kliknięcie punktu na mapie zmienia miasto (Wiedeń — OBWE)', pinCity && selected.includes('Wiedeń') && selected.includes('OBWE') && selected.includes('MAEA'), selected)
await page.locator('.atlas-city-chip', { hasText: 'Nowy Jork' }).click()
await page.waitForTimeout(200)
selected = (await page.locator('.atlas-selected').innerText()).replace(/\n/g, ' | ')
check('instytucje: Nowy Jork — siedziba główna ONZ', selected.includes('Nowy Jork') && selected.includes('ONZ — siedziba główna'), selected)
await page.locator('.atlas-panel').scrollIntoViewIfNeeded()
await page.waitForTimeout(300)
await page.screenshot({ path: path.join(outDir, 'atlas-desktop-instytucje.png') })

/* ---------------- E. Ludzie władzy ---------------- */
const leaderNames = await page.locator('.atlas-leaders .atlas-person h3').allInnerTexts()
check(
  'ludzie: 4 aktualne osoby w kolejności',
  leaderNames.join('|') === 'Karol Nawrocki|Donald Tusk|Włodzimierz Czarzasty|Małgorzata Kidawa-Błońska',
  leaderNames.join('|'),
)
const leadersSection = page.locator('.atlas-section').nth(0)
await leadersSection.scrollIntoViewIfNeeded()
await page.waitForTimeout(900)
const leadersImages = await page.evaluate(() =>
  [...document.querySelectorAll('.atlas-leaders img, .atlas-event img')].map((img) => ({ src: img.getAttribute('src'), ok: img.complete && img.naturalWidth > 50 })),
)
check('ludzie: wszystkie zdjęcia (8 osób) wczytały się', leadersImages.length === 9 && leadersImages.every((item) => item.ok), JSON.stringify(leadersImages.filter((item) => !item.ok)))
const roles = ((await leadersSection.textContent()) ?? '').replace(/\s+/g, ' ')
check(
  'ludzie: funkcje i daty',
  roles.includes('Prezydent Rzeczypospolitej Polskiej') && roles.includes('od 6 sierpnia 2025') && roles.includes('Prezes Rady Ministrów') && roles.includes('od 13 grudnia 2023') && roles.includes('Marszałek Sejmu') && roles.includes('od 18 listopada 2025') && roles.includes('Marszałek Senatu') && roles.includes('od 13 listopada 2023'),
  roles.slice(0, 200),
)
check('ludzie: podpisy zdjęć z licencjami', (await leadersSection.locator('.atlas-credit').count()) === 4)
await page.screenshot({ path: path.join(outDir, 'atlas-desktop-ludzie.png') })

const historySection = page.locator('.atlas-section').nth(1)
await historySection.scrollIntoViewIfNeeded()
await page.waitForTimeout(700)
const events = await historySection.locator('.atlas-event').allInnerTexts()
check('historia: 2 wydarzenia (NATO 1999 i UE 2004)', events.length === 2 && events[0].includes('12 marca 1999') && events[0].includes('Polska wchodzi do NATO') && events[1].includes('1 maja 2004') && events[1].includes('Polska wchodzi do Unii Europejskiej'))
check('historia: NATO — Kwaśniewski i Buzek', events[0].includes('Aleksander Kwaśniewski') && events[0].includes('Jerzy Buzek') && (await historySection.locator('.atlas-event').nth(0).locator('.atlas-mini-person').count()) === 2)
check('historia: UE — Kwaśniewski, Miller i Belka', events[1].includes('Aleksander Kwaśniewski') && events[1].includes('Leszek Miller') && events[1].includes('Marek Belka') && (await historySection.locator('.atlas-event').nth(1).locator('.atlas-mini-person').count()) === 3)
check('historia: referendum 2003 (77,45% i 58,85%)', events[1].includes('77,45%') && events[1].includes('58,85%'))
await page.screenshot({ path: path.join(outDir, 'atlas-desktop-historia.png') })
await page.locator('.atlas-footer').scrollIntoViewIfNeeded()
await page.waitForTimeout(300)
check('atlas: stopka ze źródłami', (await page.locator('.atlas-footer').innerText()).includes('Narodowy Spis Powszechny') && (await page.locator('.atlas-footer').innerText()).includes('Wikimedia Commons'))
await context.close()

/* ---------------- F. Mobile ---------------- */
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

await mp.goto(`${base}/atlas`, { waitUntil: 'networkidle' })
await mp.waitForSelector('.atlas-powiat')
await mp.waitForTimeout(500)
const overflow390 = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
mcheck('mobile: brak poziomego przewijania strony (390 px)', overflow390 <= 0, `overflow=${overflow390}`)
const mobileNav = await mp.locator('.mobile-nav .mobile-link').allInnerTexts()
mcheck('mobile: 6 pozycji dolnej nawigacji', mobileNav.map((t) => t.trim()).join('|') === 'Pulpit|Działy|Fiszki|Atlas|Zadania|Egzamin', mobileNav.join('|'))
mcheck('mobile: Atlas aktywny w dolnej nawigacji', (await mp.locator('.mobile-nav .mobile-link.is-active').innerText()).trim() === 'Atlas')
const tabTexts = await mp.locator('.atlas-tab').allInnerTexts()
mcheck('mobile: skrócone etykiety zakładek', tabTexts.map((t) => t.trim()).join('|') === 'Wyznania|Języki|UE|NATO|OBWE|ONZ|RB ONZ|Instytucje', tabTexts.join('|'))
const polandScroll = await mp.locator('.atlas-map-wrap--poland').evaluate((el) => ({ scroll: el.parentElement.scrollWidth, client: el.parentElement.clientWidth }))
mcheck('mobile: mapa Polski mieści się bez przewijania w poziomie', polandScroll.scroll <= polandScroll.client + 1, JSON.stringify(polandScroll))
const tabHeights = await mp.locator('.atlas-tab').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)))
mcheck('mobile: zakładki mają co najmniej 44 px wysokości', tabHeights.every((h) => h >= 44), JSON.stringify(tabHeights))
await mp.locator('.atlas-powiat').nth(0).scrollIntoViewIfNeeded()
await mp.waitForTimeout(300)
await mp.screenshot({ path: path.join(outDir, 'atlas-mobile-wyznania.png') })

// wybór powiatu na dotyku
await mp.evaluate(() => {
  const el = [...document.querySelectorAll('.atlas-powiat')].find((p) => p.querySelector('title')?.textContent?.includes('hajnowski'))
  el?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
})
await mp.waitForTimeout(250)
mcheck('mobile: wybór powiatu aktualizuje panel informacyjny', (await mp.locator('.atlas-selected').innerText()).includes('powiat hajnowski'))

// instytucje na telefonie: mapa wyśrodkowana, miasta ≥ 44 px
await mp.locator('#atlas-tab-instytucje').click()
await mp.waitForSelector('.atlas-pin-group')
await mp.waitForTimeout(500)
const centered = await mp.locator('.atlas-map-scroll').evaluate((el) => ({ left: el.scrollLeft, max: el.scrollWidth - el.clientWidth }))
mcheck('mobile: mapa instytucji startuje wyśrodkowany', centered.max <= 0 || centered.left > 0, JSON.stringify(centered))
const chipHeights = await mp.locator('.atlas-city-chip').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)))
mcheck('mobile: przyciski miast mają co najmniej 44 px', chipHeights.every((h) => h >= 44), JSON.stringify(chipHeights))
await mp.locator('.atlas-city-chip', { hasText: 'Haga' }).click()
await mp.waitForTimeout(250)
mcheck('mobile: wybór miasta z listy działa', (await mp.locator('.atlas-selected').innerText()).includes('Międzynarodowy Trybunał Sprawiedliwości'))
await mp.locator('.atlas-panel').scrollIntoViewIfNeeded()
await mp.waitForTimeout(300)
await mp.screenshot({ path: path.join(outDir, 'atlas-mobile-instytucje.png') })
const overflowAfter = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
mcheck('mobile: brak poziomego przewijania po zmianie zakładki', overflowAfter <= 0, `overflow=${overflowAfter}`)

// liderzy na telefonie
await mp.locator('.atlas-leaders').scrollIntoViewIfNeeded()
await mp.waitForTimeout(900)
const mobileImgs = await mp.evaluate(() => [...document.querySelectorAll('.atlas-leaders img')].map((img) => img.complete && img.naturalWidth > 50))
mcheck('mobile: zdjęcia obecnych władz się wczytały', mobileImgs.length === 4 && mobileImgs.every(Boolean), JSON.stringify(mobileImgs))
await mp.screenshot({ path: path.join(outDir, 'atlas-mobile-ludzie.png') })

// 320 px: najwęższy ekran
await mp.setViewportSize({ width: 320, height: 700 })
await mp.waitForTimeout(400)
const overflow320 = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
mcheck('mobile: brak poziomego przewijania przy 320 px', overflow320 <= 0, `overflow=${overflow320}`)
const nav320 = await mp.locator('.mobile-nav .mobile-link').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)))
mcheck('mobile: dolna nawigacja czytelna przy 320 px (6 pozycji, wysokość ≥ 44 px)', nav320.length === 6 && nav320.every((h) => h >= 44), JSON.stringify(nav320))
await mctx.close()

errors.push(...mErrors)
const failed = [...checks, ...mchecks].filter((item) => !item.ok)
const summary = { passed: checks.length + mchecks.length - failed.length, failed: failed.length, errors, failures: failed }
fs.writeFileSync(path.join(outDir, 'verify-atlas-report.json'), JSON.stringify(summary, null, 2))
console.log(JSON.stringify(summary, null, 2))
await browser.close()
process.exit(failed.length || errors.length ? 1 : 0)
