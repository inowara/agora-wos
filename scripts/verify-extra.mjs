import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const base = (process.env.BASE_URL ?? 'http://localhost:4173').replace(/\/+$/, '')
const basePath = new URL(base).pathname.replace(/\/+$/, '')
const stripBase = (href) => (basePath && href?.startsWith(`${basePath}/`) ? href.slice(basePath.length) : href)
const outDir = path.resolve('screenshots')
fs.mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, acceptDownloads: true })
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
  await page.waitForTimeout(900)
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: false })
}

async function openLesson(id) {
  await page.goto(`${base}/lekcja/${id}`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.lesson-title', { timeout: 8000 })
}

// A. collect all lessons from section pages
const sectionIds = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV']
const lessonIds = []
const cachedIdsPath = path.join(outDir, 'lesson-ids.json')
const useCache = process.env.SKIP_ALL === '1' && fs.existsSync(cachedIdsPath)
if (useCache) lessonIds.push(...JSON.parse(fs.readFileSync(cachedIdsPath, 'utf8')))
for (const sectionId of useCache ? [] : sectionIds) {
  await page.goto(`${base}/dzial/${sectionId}`, { waitUntil: 'networkidle' })
  const hrefs = await page.locator('.lesson-row').evaluateAll((rows) => rows.map((row) => row.getAttribute('href') ?? row.querySelector('a')?.getAttribute('href') ?? ''))
  const links = await page.locator('.lesson-row a').evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href')))
  const all = [...new Set([...hrefs, ...links])].filter((href) => href && stripBase(href).startsWith('/lekcja/'))
  await check(`section ${sectionId} rows link to lessons`, all.length >= 1, JSON.stringify(all.slice(0, 2)))
  for (const href of all) lessonIds.push(stripBase(href).replace('/lekcja/', ''))
  console.log(`section ${sectionId}: ${all.length} lesson links, first=${all[0]}`)
}
if (!useCache) {
  await check('128 lessons reachable through section pages', lessonIds.length === 128, `got ${lessonIds.length}`)
  await check('lesson links are unique', new Set(lessonIds).size === lessonIds.length)
  console.log('collected', lessonIds.length, 'lesson links', lessonIds.slice(0, 3), lessonIds.slice(-3))
  fs.writeFileSync(cachedIdsPath, JSON.stringify(lessonIds, null, 2))
}

// B. render every lesson and inspect output
const seen = new Set()
let badLessons = []
for (const id of useCache ? [] : lessonIds) {
  await openLesson(id)
  const info = await page.evaluate(() => {
    const title = document.querySelector('.lesson-title')?.textContent?.trim() ?? ''
    const prose = document.querySelector('.lesson-prose')
    const text = prose?.textContent ?? ''
    const official = document.querySelector('.official-box p')?.textContent?.trim() ?? ''
    return {
      title,
      officialLen: official.length,
      paragraphs: prose?.querySelectorAll('p').length ?? 0,
      lists: prose?.querySelectorAll('ul, ol').length ?? 0,
      tables: prose?.querySelectorAll('table').length ?? 0,
      terms: document.querySelectorAll('.term-card').length,
      h2: document.querySelectorAll('.lesson-h2').length,
      tocLinks: document.querySelectorAll('.toc-card a').length,
      raw: /\*\*|##\s|\[object|undefined|NaN|^>\s/m.test(text),
      rawSample: text.match(/\*\*|##\s|\[object|undefined|NaN/m)?.[0] ?? '',
      code: document.querySelector('.lesson-code')?.textContent?.trim() ?? '',
    }
  })
  if (!info.title || info.officialLen < 10 || info.paragraphs < 1 || info.terms < 1 || info.raw || info.h2 !== info.tocLinks) {
    badLessons.push({ id, ...info })
  }
  seen.add(id)
}
if (!useCache) {
  await check('all 128 lessons render cleanly', badLessons.length === 0, JSON.stringify(badLessons.slice(0, 5)))
  await check('every lesson visited', seen.size === 128, `${seen.size}`)
  console.log('rendered', seen.size, 'lessons; problems:', badLessons.length)
}

// C. mixed-block lessons render lists properly
for (const id of ['III-3', 'III-8', 'III-10', 'VII-6', 'X-5', 'XII-6']) {
  await openLesson(id)
  const info = await page.evaluate(() => ({
    lists: document.querySelectorAll('.lesson-prose ul.lesson-list').length,
    items: document.querySelectorAll('.lesson-prose ul.lesson-list li').length,
    inlineBullets: [...document.querySelectorAll('.lesson-prose p')].filter((p) => /\s-\s/.test(p.textContent ?? '') && /:\s-\s/.test(p.textContent ?? '')).length,
  }))
  await check(`${id} list renders as list`, info.lists >= 1 && info.items >= 2 && info.inlineBullets === 0, JSON.stringify(info))
}

// D. study flow with keyboard + full deck completion
await page.goto(`${base}/fiszki?tryb=nauka&lekcja=III-3`, { waitUntil: 'networkidle' })
try {
  await page.waitForSelector('.flashcard', { timeout: 8000 })
} catch (error) {
  console.error('DEBUG study page:', page.url(), (await page.locator('body').innerText()).slice(0, 400).replace(/\n/g, ' | '))
  console.error('DEBUG storage:', await page.evaluate(() => localStorage.getItem('agora-wos-progress-v1')))
  throw error
}
const focusBefore = await page.evaluate(() => document.activeElement?.tagName)
await page.keyboard.press('Space')
await page.waitForTimeout(650)
await check('Space flips the card', (await page.locator('.flashcard.is-flipped').count()) === 1, `focus=${focusBefore}`)
await check('rating visible after keyboard flip', (await page.locator('.rating-row').count()) === 1)
await page.keyboard.press('1')
await page.waitForTimeout(560)
await check('key 1 rates as review and advances', (await page.locator('.study-counter').innerText()).includes('Karta 2 z 3'))
const activeAfterRate = await page.evaluate(() => document.activeElement?.tagName)
await page.keyboard.press('Space')
await page.waitForTimeout(650)
await page.keyboard.press('2')
await page.waitForTimeout(560)
await check('key 2 rates as known and advances', (await page.locator('.study-counter').innerText()).includes('Karta 3 z 3'), `active=${activeAfterRate}`)
await page.locator('.flashcard').click()
await page.waitForTimeout(700)
await page.locator('.rating-btn--known').click()
await page.waitForTimeout(620)
await check('study summary appears after last card', (await page.locator('.study-summary').count()) === 1)
const stats = await page.locator('.summary-stat strong').allInnerTexts()
await check('summary stats = 2 known, 1 review, 0 skipped', JSON.stringify(stats) === JSON.stringify(['2', '1', '0']), JSON.stringify(stats))
await check('summary offers repeat of 1 review card', (await page.locator('.summary-actions button', { hasText: 'Powtórz nieopanowane' }).count()) === 1)
await shot('20-study-summary-desktop')

const storedStatuses = await page.evaluate(() => JSON.parse(localStorage.getItem('agora-wos-progress-v1') ?? '{}').cardStatus ?? {})
await check('card statuses persisted (2 known, 1 review)', Object.values(storedStatuses).filter((v) => v === 'known').length === 2 && Object.values(storedStatuses).filter((v) => v === 'review').length === 1, JSON.stringify(storedStatuses))

// E. hub counts reflect ratings
await page.goto(`${base}/fiszki`, { waitUntil: 'networkidle' })
const heroNums = await page.locator('.flash-hero-numbers').innerText()
await check('hub hero shows 2 umiem, 1 do powtórki', /2[\s\S]*umiem/.test(heroNums) && /1[\s\S]*do powtórki/.test(heroNums), heroNums.replace(/\n/g, '|'))
await shot('21-fiszki-hub-after-study')

// F. review mode shows only the review card
await page.goto(`${base}/fiszki?tryb=nauka&powtorka=1`, { waitUntil: 'networkidle' })
await page.waitForSelector('.flashcard')
const reviewCounter = await page.locator('.study-counter').innerText()
await check('powtorka=1 limits deck to 1 review card', reviewCounter.includes('Karta 1 z 1'), reviewCounter)
await page.locator('.flashcard').click()
await page.waitForTimeout(700)
await page.locator('.rating-btn--known').click()
await page.waitForTimeout(620)
const finalTitle = await page.locator('.study-summary h1').innerText()
await check('review mode finishes with all-known title', finalTitle.includes('Wszystko opanowane'), finalTitle)
await check('all cards now known', (await page.locator('.summary-stat--known strong').innerText()) === '1')

// G. shuffle and skip in section III deck
await page.goto(`${base}/fiszki?dzial=III`, { waitUntil: 'networkidle' })
await page.waitForSelector('.flashcard')
const shuffleBefore = await page.locator('.study-counter').innerText()
await page.locator('.flash-controls button', { hasText: 'Wymieszaj' }).click()
await page.waitForTimeout(250)
const shuffleAfter = await page.locator('.study-counter').innerText()
const deckTotal = parseInt(shuffleBefore.match(/z (\d+)/)?.[1] ?? '0', 10)
await check('shuffle keeps the same deck size', shuffleAfter === `Karta 1 z ${deckTotal}` && deckTotal === 33, `${shuffleBefore} -> ${shuffleAfter}`)
await page.locator('.flash-controls button', { hasText: 'Pomiń kartę' }).click()
await page.waitForTimeout(560)
await check('skip advances without rating', (await page.locator('.study-counter').innerText()).includes('Karta 2 z 33'))

// H. invalid routes
await page.goto(`${base}/lekcja/ZZ-9`, { waitUntil: 'networkidle' })
await check('unknown lesson shows empty state', (await page.locator('.empty-state h1').innerText()).includes('Nie znaleziono'), await page.locator('.empty-state h1').innerText())
await shot('22-lesson-not-found-desktop')
await page.goto(`${base}/fiszki?lekcja=nope`, { waitUntil: 'networkidle' })
await check('unknown deck shows empty state', (await page.locator('.study-empty').innerText()).includes('Nie znaleziono'), (await page.locator('.study-empty').innerText()).slice(0, 60))
await page.goto(`${base}/nie-ma-takiej-strony`, { waitUntil: 'networkidle' })
const notFoundText = await page.locator('body').innerText()
await check('unknown path handled without crash', notFoundText.length > 10 && (await page.locator('.mobile-bar, .sidebar, .empty-state, .lesson-shell').count()) >= 1)

// I. exam export and reset
await page.goto(`${base}/egzamin`, { waitUntil: 'networkidle' })
const [download] = await Promise.all([
  page.waitForEvent('download', { timeout: 8000 }),
  page.locator('.side-panel-actions button', { hasText: 'Eksportuj postęp' }).click(),
])
const downloadPath = path.join(outDir, 'exported-progress.json')
await download.saveAs(downloadPath)
const exported = JSON.parse(fs.readFileSync(downloadPath, 'utf8'))
await check('export downloads valid progress JSON', download.suggestedFilename() === 'agora-wos-postep.json' && Object.values(exported.cardStatus ?? {}).filter((v) => v === 'known').length === 3, download.suggestedFilename())
page.once('dialog', (dialog) => dialog.accept())
await page.locator('.side-panel-actions button', { hasText: 'Wyczyść postęp' }).click()
await page.waitForTimeout(350)
const afterReset = await page.evaluate(() => localStorage.getItem('agora-wos-progress-v1'))
await check('reset clears stored progress', !afterReset || JSON.parse(afterReset).cardStatus === undefined || Object.keys(JSON.parse(afterReset).cardStatus ?? {}).length === 0, String(afterReset).slice(0, 120))
await check('reset confirmation note shown', (await page.locator('.reset-note').count()) === 1)
await shot('23-exam-reset-desktop')
await page.goto(`${base}/`, { waitUntil: 'networkidle' })
const homeText = await page.locator('body').innerText()
await check('dashboard back to zero after reset', homeText.includes('0 z 128 lekcji'), homeText.includes('0 z 128 lekcji') ? '' : 'missing zero state')

await browser.close()

const failed = checks.filter((item) => !item.ok)
const summary = { passed: checks.length - failed.length, failed: failed.length, errors, failures: failed }
fs.writeFileSync(path.join(outDir, 'verify-extra-report.json'), JSON.stringify(summary, null, 2))
console.log(JSON.stringify(summary, null, 2))
process.exit(failed.length || errors.length ? 1 : 0)