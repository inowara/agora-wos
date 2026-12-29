import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const base = (process.env.BASE_URL ?? 'http://localhost:4173').replace(/\/+$/, '')
const outDir = path.resolve('screenshots')
fs.mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 })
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

async function noHorizontalOverflow(label) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  await check(`no horizontal overflow: ${label}`, overflow <= 2, `overflow=${overflow}px`)
}

async function shot(name) {
  await page.waitForTimeout(900)
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: false })
}

// 1. Dashboard
await page.goto(`${base}/`, { waitUntil: 'networkidle' })
await check('dashboard h1', (await page.locator('h1').first().innerText()).includes('Wiedza obywatelska'))
await check('dashboard section cards = 15', (await page.locator('.section-card').count()) === 15)
await check('dashboard no error fallback', (await page.locator('body').innerText()).includes('128 lekcji'))
await noHorizontalOverflow('dashboard desktop')
await shot('01-dashboard-desktop')

// 2. Sections overview
await page.goto(`${base}/dzialy`, { waitUntil: 'networkidle' })
await check('sections rows = 15', (await page.locator('.section-row').count()) === 15)
await noHorizontalOverflow('sections desktop')
await shot('02-sections-desktop')

// 3. Section page
await page.goto(`${base}/dzial/III`, { waitUntil: 'networkidle' })
await check('section III lesson rows = 12', (await page.locator('.lesson-row').count()) === 12)
await check('section III title', (await page.locator('h1').first().innerText()).includes('Społeczności i wspólnoty'))
await noHorizontalOverflow('section III desktop')
await shot('03-section-desktop')

// 4. Lesson page
await page.goto(`${base}/lekcja/III-3`, { waitUntil: 'networkidle' })
await check('lesson title', (await page.locator('.lesson-title').innerText()).includes('Władza jako fenomen'))
await check('official requirement visible', (await page.locator('.official-box').innerText()).includes('Dz.U. 2024 poz. 1019'))
await check('lesson content has callout', (await page.locator('.callout').count()) >= 1)
await page.goto(`${base}/lekcja/III-1`, { waitUntil: 'networkidle' })
await check('lesson content has table', (await page.locator('.lesson-table').count()) >= 1)
await page.goto(`${base}/lekcja/III-3`, { waitUntil: 'networkidle' })
await check('lesson has terms', (await page.locator('.term-card').count()) >= 1)
await noHorizontalOverflow('lesson desktop')
await shot('04-lesson-desktop')

await page.locator('.check-card button').click()
await check('check answer revealed', await page.locator('.check-answer').isVisible())
await page.locator('.lesson-topbar-actions button').click()
await check('lesson marked complete', (await page.locator('.lesson-topbar-actions button').innerText()).includes('Przerobione'))
const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('agora-wos-progress-v1') ?? '{}'))
await check('progress persisted to localStorage', Array.isArray(stored.completedLessons) && stored.completedLessons.includes('III-3'))
await shot('05-lesson-complete-desktop')

// next lesson navigation
await page.locator('.lesson-pager-card--next').click()
await page.waitForLoadState('networkidle')
await check('next lesson opens III-4', page.url().endsWith('/lekcja/III-4'))
await page.goto(`${base}/lekcja/III-3`, { waitUntil: 'networkidle' })

// 5. Flashcards hub
await page.goto(`${base}/fiszki`, { waitUntil: 'networkidle' })
await check('flashcards hub h1', (await page.locator('h1').first().innerText()).includes('Fiszki'))
await check('deck cards = 16', (await page.locator('.deck-card').count()) === 16)
const totalCards = await page.locator('.deck-card--all .deck-card-count').innerText()
await check('flashcard total > 200', parseInt(totalCards, 10) > 200, totalCards)
await noHorizontalOverflow('flashcards hub desktop')
await shot('06-fiszki-hub-desktop')

// 6. Flashcards study for lesson III-3
await page.goto(`${base}/fiszki?tryb=nauka&lekcja=III-3`, { waitUntil: 'networkidle' })
await page.waitForSelector('.flashcard')
const firstTerm = await page.locator('.flashcard-term').innerText()
await check('study shows a term', firstTerm.length > 2, firstTerm)
await check('rating hidden before flip', (await page.locator('.rating-row').count()) === 0)
await shot('07-fiszki-study-front-desktop')
await page.locator('.flashcard').click()
await page.waitForTimeout(850)
await check('flashcard flips to definition', await page.locator('.flashcard-definition').isVisible())
await check('rating visible after flip', (await page.locator('.rating-row').count()) === 1)
await shot('08-fiszki-study-back-desktop')
const beforeCounter = await page.locator('.study-counter').innerText()
await page.locator('.rating-btn--known').click()
await page.waitForTimeout(620)
const afterFlipState = await page.evaluate(() => JSON.parse(localStorage.getItem('agora-wos-progress-v1') ?? '{}'))
await check('flashcard rating persisted', Object.keys(afterFlipState.cardStatus ?? {}).length >= 1, beforeCounter)
await check('study advances or ends', (await page.locator('.study-summary').count()) === 1 || (await page.locator('.study-counter').innerText()) !== beforeCounter)
if ((await page.locator('.study-summary').count()) === 1) await shot('09-fiszki-summary-desktop')

// 7. Flashcards browse
await page.goto(`${base}/fiszki?tryb=przegladaj`, { waitUntil: 'networkidle' })
await check('browse list shows all cards', (await page.locator('.browse-card').count()) === parseInt(totalCards, 10), `${await page.locator('.browse-card').count()} vs ${totalCards}`)
await page.locator('.search-field input').fill('zoon politikon')
await page.waitForTimeout(200)
await check('browse search filters', (await page.locator('.browse-card').count()) === 1)
await noHorizontalOverflow('flashcards browse desktop')
await shot('10-fiszki-browse-desktop')

// 8. Exam page
await page.goto(`${base}/egzamin`, { waitUntil: 'networkidle' })
await check('exam h1', (await page.locator('h1').first().innerText()).includes('Matura z WOS-u'))
await check('exam sources >= 4', (await page.locator('.source-card').count()) >= 4)
await check('exam has 15 section chips', (await page.locator('.exam-section-chip').count()) === 15)
await noHorizontalOverflow('exam desktop')
await shot('11-egzamin-desktop')

// 9. Mobile pass
await page.setViewportSize({ width: 390, height: 844 })
await page.goto(`${base}/`, { waitUntil: 'networkidle' })
await noHorizontalOverflow('dashboard mobile')
await check('mobile nav visible', await page.locator('.mobile-nav').isVisible())
await shot('12-dashboard-mobile')

await page.goto(`${base}/lekcja/III-3`, { waitUntil: 'networkidle' })
await noHorizontalOverflow('lesson mobile')
await check('mobile lesson index visible', await page.locator('.mobile-lesson-index').isVisible())
await shot('13-lesson-mobile')

await page.goto(`${base}/fiszki?tryb=nauka&lekcja=III-3`, { waitUntil: 'networkidle' })
await page.waitForSelector('.flashcard')
await noHorizontalOverflow('study mobile')
await shot('14-fiszki-study-mobile')

await page.goto(`${base}/dzial/XI`, { waitUntil: 'networkidle' })
await noHorizontalOverflow('section XI mobile')
await check('section XI lesson rows = 23', (await page.locator('.lesson-row').count()) === 23, `${await page.locator('.lesson-row').count()}`)
await shot('15-section-xi-mobile')

await page.goto(`${base}/fiszki`, { waitUntil: 'networkidle' })
await noHorizontalOverflow('fiszki hub mobile')
await shot('16-fiszki-hub-mobile')

await page.goto(`${base}/egzamin`, { waitUntil: 'networkidle' })
await noHorizontalOverflow('exam mobile')
await shot('17-egzamin-mobile')

await browser.close()

const failed = checks.filter((item) => !item.ok)
const summary = {
  passed: checks.length - failed.length,
  failed: failed.length,
  errors,
  totalCards,
  checks,
}
fs.writeFileSync(path.join(outDir, 'verify-report.json'), JSON.stringify(summary, null, 2))
console.log(JSON.stringify({ passed: summary.passed, failed: summary.failed, errors, totalCards, failures: failed }, null, 2))
process.exit(failed.length || errors.length ? 1 : 0)