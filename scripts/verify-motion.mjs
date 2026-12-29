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

const animationNames = (selector) =>
  page.evaluate((sel) => {
    const element = document.querySelector(sel)
    if (!element) return null
    return element.getAnimations().map((animation) => animation.animationName ?? 'transition')
  }, selector)

// 1. Dashboard entrance + ring + bar + orbit
await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' })
await page.waitForSelector('.section-card')
const dashNames = await animationNames('.section-card')
await check('dashboard section cards animate with rise-in', Array.isArray(dashNames) && dashNames.includes('rise-in'), JSON.stringify(dashNames))
const stageNames = await animationNames('.route-stage')
await check('route stage plays page-enter', Array.isArray(stageNames) && stageNames.includes('page-enter'), JSON.stringify(stageNames))
const ringNames = await animationNames('.hero-progress .ring-progress')
await check('hero progress ring plays ring-draw', Array.isArray(ringNames) && ringNames.includes('ring-draw'), JSON.stringify(ringNames))
const orbitNames = await animationNames('.hero-orbit--one')
await check('hero orbit floats infinitely', Array.isArray(orbitNames) && orbitNames.includes('orbit-drift'), JSON.stringify(orbitNames))
const barNames = await animationNames('.hero-progress .progress-bar span').catch(() => null)
await check('progress bars grow on mount', (await page.evaluate(() => document.querySelector('.section-card .progress-bar > span')?.getAnimations().some((a) => a.animationName === 'bar-grow'))) === true)
await page.screenshot({ path: path.join(outDir, '30-motion-dashboard-entrance.png') })
await page.waitForTimeout(1500)

// ring must settle at its target offset after the draw animation
const ringSettled = await page.evaluate(() => {
  const ring = document.querySelector('.hero-progress .ring-progress')
  if (!ring) return null
  const target = Number(ring.getAttribute('stroke-dashoffset'))
  const computed = parseFloat(getComputedStyle(ring).strokeDashoffset)
  const running = ring.getAnimations().filter((a) => a.playState === 'running').length
  return { target, computed, running }
})
await check('ring animation finishes at target offset', ringSettled && Math.abs(ringSettled.target - ringSettled.computed) < 1.5 && ringSettled.running === 0, JSON.stringify(ringSettled))

// 2. Study: enter, flip, rating exit, feedback, next card
await page.goto(`${base}/fiszki?tryb=nauka&lekcja=III-3`, { waitUntil: 'domcontentloaded' })
await page.waitForSelector('.flashcard')
const enterNames = await animationNames('.flashcard')
await check('flashcard enters with card-enter', Array.isArray(enterNames) && enterNames.includes('card-enter'), JSON.stringify(enterNames))
const firstTerm = await page.locator('.flashcard-term').first().innerText()
await page.waitForTimeout(600)

await page.locator('.flashcard').click()
await page.waitForTimeout(230)
await page.screenshot({ path: path.join(outDir, '31-motion-flip-mid.png') })
const flipMid = await page.evaluate(() => getComputedStyle(document.querySelector('.flashcard-inner')).transform)
const backNames = await page.evaluate(() => document.querySelector('.flashcard-back-term')?.getAnimations().map((a) => a.animationName) ?? [])
await page.waitForTimeout(520)
const flipEnd = await page.evaluate(() => getComputedStyle(document.querySelector('.flashcard-inner')).transform)
await check('flip animates 3D rotation over time', flipMid !== flipEnd && flipEnd.startsWith('matrix3d'), `${flipMid.slice(0, 60)} -> ${flipEnd.slice(0, 60)}`)
await check('back-face content animates in after flip', backNames.includes('back-line'), JSON.stringify(backNames))
await page.waitForTimeout(300)

await page.locator('.rating-btn--known').click()
await page.waitForTimeout(90)
const exitState = await page.evaluate(() => {
  const card = document.querySelector('.flashcard')
  const feedback = document.querySelector('.flash-feedback')
  return {
    classes: card?.className ?? '',
    feedbackText: feedback?.textContent?.trim() ?? '',
    feedbackAnimation: feedback?.getAnimations().map((a) => a.animationName) ?? [],
  }
})
await page.screenshot({ path: path.join(outDir, '32-motion-rating-feedback.png') })
await check('known rating adds exit class', exitState.classes.includes('is-exiting--known'), exitState.classes)
await check('rating shows floating feedback pill', exitState.feedbackText === 'Umiem' && exitState.feedbackAnimation.includes('feedback-float'), JSON.stringify(exitState))
await page.waitForFunction(() => document.querySelector('.study-counter')?.textContent?.includes('Karta 2 z 3'), null, { timeout: 3000 })
const afterAdvance = await page.evaluate(() => ({
  counter: document.querySelector('.study-counter')?.textContent?.trim() ?? '',
  term: document.querySelector('.flashcard-term')?.textContent?.trim() ?? '',
  enter: document.querySelector('.flashcard')?.getAnimations().map((a) => a.animationName) ?? [],
  exiting: Boolean(document.querySelector('.flashcard.is-exiting')),
}))
await check('next card mounts with enter animation after exit', afterAdvance.counter.includes('Karta 2 z 3') && !afterAdvance.exiting && afterAdvance.enter.includes('card-enter'), JSON.stringify(afterAdvance))
await check('next card is a different term', afterAdvance.term !== firstTerm, `${firstTerm} -> ${afterAdvance.term}`)

// review direction via keyboard
await page.evaluate(() => (document.activeElement instanceof HTMLElement ? document.activeElement.blur() : undefined))
await page.keyboard.press('Space')
await page.waitForTimeout(650)
await page.keyboard.press('1')
await page.waitForTimeout(90)
const reviewExit = await page.evaluate(() => ({
  classes: document.querySelector('.flashcard')?.className ?? '',
  feedback: document.querySelector('.flash-feedback')?.textContent?.trim() ?? '',
}))
await check('keyboard review rating uses review exit + feedback', reviewExit.classes.includes('is-exiting--review') && reviewExit.feedback === 'Do powtórki', JSON.stringify(reviewExit))
await page.waitForTimeout(600)
await check('keyboard review advances to card 3', (await page.locator('.study-counter').innerText()).includes('Karta 3 z 3'))

// summary animations
await page.locator('.flashcard').click()
await page.waitForTimeout(650)
await page.locator('.rating-btn--known').click()
await page.waitForTimeout(650)
const summaryAnim = await page.evaluate(() => ({
  badge: document.querySelector('.summary-badge')?.getAnimations().map((a) => a.animationName) ?? [],
  stats: [...document.querySelectorAll('.summary-stat')].map((el) => el.getAnimations().map((a) => a.animationName)),
}))
await check('summary badge and stats animate in', summaryAnim.badge.includes('badge-pop') && summaryAnim.stats.length === 3 && summaryAnim.stats.every((list) => list.includes('rise-in')), JSON.stringify(summaryAnim))
await page.waitForTimeout(900)
await page.screenshot({ path: path.join(outDir, '33-motion-summary-settled.png') })

// 3. Hub + browse animations
await page.goto(`${base}/fiszki`, { waitUntil: 'domcontentloaded' })
await page.waitForSelector('.deck-card')
await page.waitForTimeout(120)
const hubAnim = await page.evaluate(() => ({
  deck: document.querySelector('.deck-card')?.getAnimations().map((a) => a.animationName) ?? [],
  orbit: document.querySelector('.flash-hero-orbit')?.getAnimations().map((a) => a.animationName) ?? [],
  ring: document.querySelector('.flash-hero .ring-progress')?.getAnimations().map((a) => a.animationName) ?? [],
}))
await check('hub decks, orbit and ring animate', hubAnim.deck.includes('rise-in') && hubAnim.orbit.includes('orbit-drift') && hubAnim.ring.includes('ring-draw'), JSON.stringify(hubAnim))
const deckDelays = await page.evaluate(() => [...document.querySelectorAll('.deck-card')].slice(0, 4).map((el) => getComputedStyle(el).animationDelay))
await check('deck cards are staggered', new Set(deckDelays).size >= 3, JSON.stringify(deckDelays))
await page.waitForTimeout(1300)

// 4. Lesson page: scroll reveal + answer animation + route page transition
await page.goto(`${base}/lekcja/III-3`, { waitUntil: 'domcontentloaded' })
await page.waitForSelector('.lesson-article')
const lessonAnim = await page.evaluate(() => ({
  article: document.querySelector('.lesson-article')?.getAnimations().map((a) => a.animationName) ?? [],
  callout: document.querySelector('.lesson-prose .callout')?.getAnimations().map((a) => a.animationName) ?? [],
  timeline: document.querySelector('.lesson-prose .callout')?.getAnimations()[0]?.timeline?.constructor?.name ?? '',
  rail: document.querySelector('.lesson-rail--left')?.getAnimations().map((a) => a.animationName) ?? [],
}))
await check('lesson article and rails animate in', lessonAnim.article.includes('rise-in') && lessonAnim.rail.includes('slide-in-left'), JSON.stringify(lessonAnim))
await check('lesson blocks use scroll-driven reveal where supported', lessonAnim.callout.includes('reveal-up') || lessonAnim.timeline === '', JSON.stringify(lessonAnim))

const finishBefore = await page.evaluate(() => {
  const el = document.querySelector('.lesson-finish')
  el?.scrollIntoView({ block: 'end' })
  return el ? parseFloat(getComputedStyle(el).opacity) : null
})
await page.waitForTimeout(450)
const finishAfter = await page.evaluate(() => {
  const el = document.querySelector('.lesson-finish')
  return el ? parseFloat(getComputedStyle(el).opacity) : null
})
await check('scroll reveal ends fully visible', finishAfter !== null && finishAfter > 0.95, `before=${finishBefore} after=${finishAfter}`)

await page.evaluate(() => document.querySelector('.check-card')?.scrollIntoView({ block: 'center' }))
await page.waitForTimeout(350)
await page.locator('.check-card button').click()
const answerAnim = await animationNames('.check-answer')
await check('check answer animates in', Array.isArray(answerAnim) && answerAnim.includes('answer-in'), JSON.stringify(answerAnim))

// route transition via sidebar link
await page.goto(`${base}/lekcja/III-3`, { waitUntil: 'networkidle' })
await page.goto(`${base}/`, { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
await page.locator('.side-link', { hasText: 'Działy' }).click()
await page.waitForSelector('.section-row')
const navAnim = await animationNames('.route-stage')
await check('client-side navigation replays page-enter', Array.isArray(navAnim) && navAnim.includes('page-enter'), JSON.stringify(navAnim))
const rowDelays = await page.evaluate(() => [...document.querySelectorAll('.section-row')].slice(0, 4).map((el) => el.getAnimations()[0]?.effect?.getTiming().delay ?? null))
await check('section rows are staggered', new Set(rowDelays).size >= 3, JSON.stringify(rowDelays))

// 5. Exam page animations
await page.goto(`${base}/egzamin`, { waitUntil: 'domcontentloaded' })
await page.waitForSelector('.exam-fact')
const examAnim = await page.evaluate(() => ({
  fact: document.querySelector('.exam-fact')?.getAnimations().map((a) => a.animationName) ?? [],
  mark: document.querySelector('.exam-hero-mark')?.getAnimations().map((a) => a.animationName) ?? [],
  chip: getComputedStyle(document.querySelector('.exam-section-chip')).transitionDuration,
}))
await check('exam facts and hero mark animate', examAnim.fact.includes('rise-in') && examAnim.mark.includes('mark-breathe'), JSON.stringify(examAnim))
await page.waitForTimeout(1500)

// 5b. Directional transitions between lessons and sections + pager spacing
await page.goto(`${base}/lekcja/III-3`, { waitUntil: 'networkidle' })
await page.waitForSelector('.lesson-article')
await page.waitForTimeout(700)
const lessonEnterClass = await page.evaluate(() => document.querySelector('.lesson-layout')?.className ?? '')
await check('lesson opens with enter transition', lessonEnterClass.includes('lesson-layout--enter'), lessonEnterClass)
await page.locator('.lesson-pager-card--next').click()
await page.waitForFunction(() => location.pathname.endsWith('/lekcja/III-4'))
await page.waitForTimeout(80)
const forwardLesson = await page.evaluate(() => {
  const el = document.querySelector('.lesson-layout')
  return { cls: el?.className ?? '', anims: el?.getAnimations().map((a) => a.animationName) ?? [] }
})
await check('next lesson slides forward', forwardLesson.cls.includes('lesson-layout--forward') && forwardLesson.anims.includes('lesson-slide-forward'), JSON.stringify(forwardLesson))
await page.waitForTimeout(700)
await page.locator('.lesson-pager-card:not(.lesson-pager-card--next)').click()
await page.waitForFunction(() => location.pathname.endsWith('/lekcja/III-3'))
await page.waitForTimeout(80)
const backLesson = await page.evaluate(() => {
  const el = document.querySelector('.lesson-layout')
  return { cls: el?.className ?? '', anims: el?.getAnimations().map((a) => a.animationName) ?? [] }
})
await check('previous lesson slides back', backLesson.cls.includes('lesson-layout--back') && backLesson.anims.includes('lesson-slide-back'), JSON.stringify(backLesson))
await page.waitForTimeout(700)

await page.goto(`${base}/lekcja/XV-1`, { waitUntil: 'networkidle' })
await page.waitForSelector('.lesson-article')
await page.waitForTimeout(600)
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await page.waitForTimeout(400)
const pagerGap = await page.evaluate(() => {
  const article = document.querySelector('.lesson-article').getBoundingClientRect()
  const pager = document.querySelector('.lesson-pager').getBoundingClientRect()
  const cards = [...document.querySelectorAll('.lesson-pager-card')]
  return {
    gap: Math.round(pager.top - article.bottom),
    cards: cards.length,
    equalHeights: cards.length === 2 ? Math.abs(cards[0].getBoundingClientRect().height - cards[1].getBoundingClientRect().height) <= 1 : false,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
  }
})
await check('lesson pager is separated from the article card', pagerGap.gap >= 12 && pagerGap.cards === 2 && pagerGap.equalHeights && pagerGap.overflow <= 0, JSON.stringify(pagerGap))

// Ukośnik na końcu odtwarza adres po przekierowaniu z GitHub Pages (/dzial/III → /dzial/III/).
await page.goto(`${base}/dzial/III/`, { waitUntil: 'networkidle' })
await page.waitForSelector('.section-hero')
await page.waitForTimeout(700)
await page.locator('.pager-card--next').click()
await page.waitForFunction(() => /\/dzial\/IV\/?$/.test(location.pathname))
await page.waitForTimeout(80)
const forwardSection = await page.evaluate(() => {
  const el = document.querySelector('.route-stage')
  return { cls: el?.className ?? '', anims: el?.getAnimations().map((a) => a.animationName) ?? [] }
})
await check('next section slides forward', forwardSection.cls.includes('route-stage--forward') && forwardSection.anims.includes('page-enter-forward'), JSON.stringify(forwardSection))
await page.waitForTimeout(700)
await page.locator('.pager-card:not(.pager-card--next)').click()
await page.waitForFunction(() => /\/dzial\/III\/?$/.test(location.pathname))
await page.waitForTimeout(80)
const backSection = await page.evaluate(() => {
  const el = document.querySelector('.route-stage')
  return { cls: el?.className ?? '', anims: el?.getAnimations().map((a) => a.animationName) ?? [] }
})
await check('previous section slides back', backSection.cls.includes('route-stage--back') && backSection.anims.includes('page-enter-back'), JSON.stringify(backSection))
await page.waitForTimeout(700)

// 6. Reduced motion: no exit delay, no entrance animations left
const reduceContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
const reducePage = await reduceContext.newPage()
await reducePage.goto(`${base}/fiszki?tryb=nauka&lekcja=III-3`, { waitUntil: 'networkidle' })
await reducePage.waitForSelector('.flashcard')
await reducePage.locator('.flashcard').click()
await reducePage.waitForTimeout(100)
await reducePage.locator('.rating-btn--known').click()
await reducePage.waitForTimeout(120)
const reduceCounter = await reducePage.locator('.study-counter').innerText().catch(() => 'none')
await check('reduced motion skips exit delay', reduceCounter.includes('Karta 2 z 3'), reduceCounter)
await reducePage.goto(`${base}/`, { waitUntil: 'domcontentloaded' })
await reducePage.waitForSelector('.section-card')
await reducePage.waitForTimeout(80)
const reduceOpacity = await reducePage.evaluate(() => {
  const cards = [...document.querySelectorAll('.section-card')]
  return cards.every((card) => parseFloat(getComputedStyle(card).opacity) > 0.99)
})
await check('reduced motion shows dashboard cards immediately', reduceOpacity)
await reducePage.goto(`${base}/lekcja/III-3`, { waitUntil: 'networkidle' })
await reducePage.waitForSelector('.lesson-article')
await reducePage.waitForTimeout(200)
await reducePage.locator('.lesson-pager-card--next').click()
await reducePage.waitForFunction(() => location.pathname.endsWith('/lekcja/III-4'))
await reducePage.waitForTimeout(140)
const reducedLesson = await reducePage.evaluate(() => {
  const el = document.querySelector('.lesson-layout')
  return { duration: parseFloat(getComputedStyle(el).animationDuration), opacity: parseFloat(getComputedStyle(el).opacity), overflow: document.documentElement.scrollWidth - window.innerWidth }
})
await check('reduced motion collapses lesson transition', reducedLesson.duration < 0.001 && reducedLesson.opacity > 0.99 && reducedLesson.overflow <= 0, JSON.stringify(reducedLesson))
await reducePage.goto(`${base}/dzial/III`, { waitUntil: 'networkidle' })
await reducePage.waitForSelector('.pager-card--next')
await reducePage.waitForTimeout(150)
await reducePage.locator('.pager-card--next').click()
await reducePage.waitForFunction(() => location.pathname.endsWith('/dzial/IV'))
await reducePage.waitForTimeout(140)
const reducedSection = await reducePage.evaluate(() => {
  const el = document.querySelector('.route-stage')
  return { duration: parseFloat(getComputedStyle(el).animationDuration), opacity: parseFloat(getComputedStyle(el).opacity) }
})
await check('reduced motion collapses section transition', reducedSection.duration < 0.001 && reducedSection.opacity > 0.99, JSON.stringify(reducedSection))
await reduceContext.close()

await browser.close()

const failed = checks.filter((item) => !item.ok)
const summary = { passed: checks.length - failed.length, failed: failed.length, errors, failures: failed }
fs.writeFileSync(path.join(outDir, 'verify-motion-report.json'), JSON.stringify(summary, null, 2))
console.log(JSON.stringify(summary, null, 2))
process.exit(failed.length || errors.length ? 1 : 0)
