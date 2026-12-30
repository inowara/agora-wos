import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

const base = (process.env.BASE_URL ?? 'http://localhost:4173').replace(/\/+$/, '')
const basePath = new URL(base).pathname.replace(/\/+$/, '')
const stripBase = (href) => (basePath && href?.startsWith(`${basePath}/`) ? href.slice(basePath.length) : href)
const outDir = path.resolve('screenshots')
fs.mkdirSync(outDir, { recursive: true })

function auditInPage() {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number)
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }
  }
  const blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 })
  const lum = (c) => {
    const v = [c.r, c.g, c.b].map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)))
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]
  }
  const ratio = (a, b) => { const la = lum(a), lb = lum(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05) }
  const effectiveBg = (el) => {
    const layers = []
    let node = el
    while (node && node.nodeType === 1) {
      const cs = getComputedStyle(node)
      if (cs.backgroundImage && cs.backgroundImage !== 'none' && !cs.backgroundImage.startsWith('url')) return { gradient: true }
      const bg = parse(cs.backgroundColor)
      if (bg && bg.a > 0) layers.push(bg)
      if (bg && bg.a === 1) break
      node = node.parentElement
    }
    let acc = { r: 255, g: 255, b: 255, a: 1 }
    for (let i = layers.length - 1; i >= 0; i -= 1) acc = blend(layers[i], acc)
    return acc
  }
  const failures = []
  const seen = new Set()
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  for (const textNode of nodes) {
    const text = (textNode.textContent ?? '').replace(/\s+/g, ' ').trim()
    if (!text) continue
    const el = textNode.parentElement
    if (!el) continue
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'OPTION', 'SELECT'].includes(el.tagName)) continue
    if (el.closest('[aria-hidden="true"]')) continue
    const cs = getComputedStyle(el)
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.05) continue
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) continue
    const fg = parse(cs.color)
    if (!fg) continue
    const bg = effectiveBg(el)
    if (bg.gradient) continue
    const composed = fg.a < 1 ? blend(fg, bg) : fg
    const r = ratio(composed, bg)
    const size = parseFloat(cs.fontSize)
    const weight = parseInt(cs.fontWeight, 10) || 400
    const large = size >= 24 || (size >= 18.66 && weight >= 700)
    const need = large ? 3 : 4.5
    if (r < need - 0.02) {
      const key = (el.className || el.tagName) + '|' + Math.round(r * 10) + '|' + text.slice(0, 16)
      if (seen.has(key)) continue
      seen.add(key)
      failures.push({
        sel: (el.tagName.toLowerCase() + (el.className ? '.' + el.className.toString().trim().split(/\s+/).slice(0, 2).join('.') : '')).slice(0, 44),
        text: text.slice(0, 28), ratio: Math.round(r * 100) / 100, need,
        fg: cs.color, bg: 'rgb(' + Math.round(bg.r) + ',' + Math.round(bg.g) + ',' + Math.round(bg.b) + ')',
      })
    }
  }
  failures.sort((a, b) => a.ratio - b.ratio)
  return { failCount: failures.length, failures: failures.slice(0, 12) }
}

function collectSmallTargets() {
  const issues = []
  const els = document.querySelectorAll('a[href], button, summary, select, input, textarea, [role="button"]')
  for (const el of els) {
    const cs = getComputedStyle(el)
    if (cs.visibility === 'hidden' || cs.display === 'none') continue
    if (el.closest('.sr-only') || el.closest('[aria-hidden="true"]')) continue
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0) continue
    if (el.classList.contains('flashcard')) continue
    if (el.classList.contains('text-link')) {
      const after = getComputedStyle(el, '::after')
      const top = parseFloat(after.top) || 0
      const bottom = parseFloat(after.bottom) || 0
      if (after.content !== 'none' && after.position === 'absolute' && r.height - top - bottom >= 44) continue
    }
    if (el.tagName === 'INPUT' && el.closest('.search-field')) {
      const field = el.closest('.search-field').getBoundingClientRect()
      if (field.height >= 44) continue
    }
    if (r.width < 44 || r.height < 44) {
      issues.push({
        el: el.tagName.toLowerCase() + '.' + (el.className || '').toString().split(' ').slice(0, 1).join(''),
        w: Math.round(r.width), h: Math.round(r.height),
        label: (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 26),
      })
    }
  }
  return issues
}

const browser = await chromium.launch()
const checks = []
const errors = []
function check(name, ok, detail = '') {
  checks.push({ name, ok: Boolean(ok), detail })
  if (!ok) console.error('FAIL ' + name + ' ' + detail)
}
function watch(page, label) {
  page.on('console', (message) => { if (message.type() === 'error') errors.push(label + ' console: ' + message.text()) })
  page.on('pageerror', (error) => errors.push(label + ' pageerror: ' + error.message))
}
async function waitForSpecialRoute(page, route) {
  if (route === '/atlas') await page.waitForSelector('.atlas-powiat')
  if (route.startsWith('/zadania')) {
    if (route.includes('zadanie=')) await page.waitForSelector('.zadania-task-card')
    else if (route.includes('dzial=')) await page.waitForSelector('.zadania-tcard')
    else await page.waitForSelector('.zadania-page .zadania-decks .zadania-deck')
  }
}
function dateKeyOffset(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
}

// A. Desktop: contrast, measure, active lesson, check card, skip link
const ctxA = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
const page = await ctxA.newPage()
watch(page, 'desktop')
const contrastPages = ['/', '/dzialy', '/dzial/II', '/dzial/III', '/dzial/IX', '/lekcja/III-3', '/lekcja/II-1', '/lekcja/XI-1', '/fiszki', '/fiszki?tryb=przegladaj', '/atlas', '/zadania', '/zadania?dzial=prawo', '/zadania?dzial=prawo&zadanie=wos-2026-06-d-pr-f23-8', '/egzamin']
const desktopContrast = []
for (const route of contrastPages) {
  await page.goto(base + route, { waitUntil: 'networkidle' })
  await waitForSpecialRoute(page, route)
  await page.waitForTimeout(350)
  const result = await page.evaluate(auditInPage)
  if (result.failCount > 0) desktopContrast.push({ route, failures: result.failures })
}
check('desktop: text contrast passes WCAG AA on all audited pages', desktopContrast.length === 0, JSON.stringify(desktopContrast).slice(0, 700))

await page.goto(base + '/lekcja/III-3', { waitUntil: 'networkidle' })
await page.waitForSelector('.lesson-article')
await page.waitForTimeout(300)

const measure = await page.evaluate(() => {
  const canvas = document.createElement('canvas')
  const ctx2 = canvas.getContext('2d')
  const paras = [...document.querySelectorAll('.lesson-prose > p')].slice(0, 8).map((p) => {
    const cs = getComputedStyle(p)
    ctx2.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily
    const text = p.textContent.trim()
    const width = ctx2.measureText(text).width
    const box = p.getBoundingClientRect().width
    const lines = Math.max(1, Math.round(width / box))
    return { chars: text.length, box: Math.round(box), cpl: Math.round(text.length / lines) }
  })
  const lead = document.querySelector('.lesson-lead')
  const lcs = getComputedStyle(lead)
  ctx2.font = lcs.fontWeight + ' ' + lcs.fontSize + ' ' + lcs.fontFamily
  const lw = ctx2.measureText(lead.textContent.trim()).width
  const lb = lead.getBoundingClientRect().width
  return {
    paras,
    lead: { box: Math.round(lb), cpl: Math.round(lead.textContent.trim().length / Math.max(1, Math.round(lw / lb))) },
    callouts: [...document.querySelectorAll('.lesson-prose > .callout p')].map((p) => Math.round(p.getBoundingClientRect().width)),
  }
})
check('lesson prose: line measure stays within 50-80 characters', measure.paras.length > 0 && measure.paras.every((p) => p.cpl <= 80 && p.box <= 560) && measure.lead.cpl <= 72, JSON.stringify({ paras: measure.paras, lead: measure.lead }))
check('lesson callouts share the same readable measure', measure.callouts.every((w) => w <= 560), JSON.stringify(measure.callouts))

const rail = await page.evaluate(() => {
  const current = document.querySelector('.rail-lesson.is-current')
  const all = [...document.querySelectorAll('.rail-lesson')]
  const cs = current ? getComputedStyle(current) : null
  const mark = current?.querySelector('.rail-lesson-mark')
  return {
    count: all.length,
    currentCount: all.filter((el) => el.classList.contains('is-current')).length,
    ariaCurrent: current?.getAttribute('aria-current') ?? '',
    othersAria: all.filter((el) => el !== current).map((el) => el.getAttribute('aria-current')).filter(Boolean).length,
    nowLabel: current?.querySelector('.rail-lesson-now')?.textContent?.trim() ?? '',
    bg: cs?.backgroundColor ?? '',
    shadow: cs?.boxShadow ?? '',
    border: cs?.borderStyle ?? '',
    markBg: mark ? getComputedStyle(mark).backgroundColor : '',
    titleWeight: current ? getComputedStyle(current.querySelector('.rail-lesson-copy > span')).fontWeight : '',
  }
})
check('active lesson: exactly one current row with aria-current="page"', rail.currentCount === 1 && rail.ariaCurrent === 'page' && rail.othersAria === 0 && rail.count === 12, JSON.stringify(rail))
check('active lesson: section-tinted surface with no border or white card shadow', rail.bg === 'rgb(221, 237, 232)' && rail.shadow === 'none' && rail.border === 'none' && rail.markBg === 'rgb(47, 111, 98)', JSON.stringify(rail))
check('active lesson: filled number badge, "Teraz" label and emphasized title', rail.nowLabel === 'Teraz' && Number(rail.titleWeight) >= 600, JSON.stringify(rail))

const field = page.locator('.check-attempt-input')
await field.scrollIntoViewIfNeeded()
await field.focus()
await page.keyboard.type('Moja odpowiedz z pamieci')
const revealButton = page.locator('.check-card button').first()
check('check card: reveal button keeps its label', (await revealButton.innerText()).includes('Pokaż przykładową odpowiedź'))
await page.keyboard.press('Tab')
const focusedText = await page.evaluate(() => (document.activeElement?.textContent ?? '').trim())
check('check card: keyboard moves from the note to the reveal button', focusedText.includes('Pokaż przykładową odpowiedź'), focusedText)
await page.keyboard.press('Enter')
await page.waitForTimeout(200)
check('check card: model answer revealed by keyboard', await page.locator('.check-answer').isVisible())
check('check card: learner draft shown next to the model answer', (await page.locator('.check-draft p').innerText()).includes('Moja odpowiedz z pamieci'))
check('check card: textarea is hidden after reveal', (await page.locator('.check-attempt-input').count()) === 0)
await page.locator('.check-answer button').click()
await page.waitForTimeout(200)
check('check card: hiding the answer restores the draft', (await field.inputValue()) === 'Moja odpowiedz z pamieci', await field.inputValue())

await page.goto(base + '/lekcja/III-3', { waitUntil: 'networkidle' })
await page.waitForSelector('.lesson-article')
await page.keyboard.press('Tab')
await page.waitForTimeout(150)
const skip = await page.evaluate(() => {
  const el = document.activeElement
  const r = el?.getBoundingClientRect()
  return { cls: el?.className ?? '', text: (el?.textContent ?? '').trim(), top: r ? Math.round(r.top) : -1, h: r ? Math.round(r.height) : 0 }
})
check('skip link: first Tab stop on a lesson page is visible', skip.cls === 'skip-link' && skip.text === 'Przejdź do treści' && skip.top >= 0 && skip.h >= 44, JSON.stringify(skip))
await page.keyboard.press('Enter')
await page.waitForTimeout(200)
check('skip link: focus lands on the lesson content', (await page.evaluate(() => document.activeElement?.id ?? '')) === 'main-content')
await page.goto(base + '/', { waitUntil: 'networkidle' })
await page.keyboard.press('Tab')
const skipHome = await page.evaluate(() => ({ cls: document.activeElement?.className ?? '', href: document.activeElement?.getAttribute('href') ?? '' }))
check('skip link: available on app shell pages', skipHome.cls === 'skip-link' && skipHome.href === '#main-content', JSON.stringify(skipHome))
await ctxA.close()

// B. Spaced repetition end-to-end
const ctxB = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
const pB = await ctxB.newPage()
watch(pB, 'review')
await pB.goto(base + '/fiszki?tryb=nauka&lekcja=III-3', { waitUntil: 'networkidle' })
await pB.waitForSelector('.flashcard')
await pB.locator('.flashcard').click()
await pB.waitForTimeout(650)
const knownSmall = await pB.locator('.rating-btn--known small').innerText()
const reviewSmall = await pB.locator('.rating-btn--review small').innerText()
check('spaced repetition: rating buttons announce the next review', knownSmall.includes('3 dni') && reviewSmall.includes('czeka na powtórkę'), knownSmall + ' / ' + reviewSmall)
await pB.locator('.rating-btn--known').click()
await pB.waitForTimeout(700)
const afterRate = await pB.evaluate(() => JSON.parse(localStorage.getItem('agora-wos-progress-v1') ?? '{}'))
const firstKnownId = Object.keys(afterRate.cardStatus ?? {})[0]
const firstSchedule = afterRate.schedule?.[firstKnownId]
check('spaced repetition: first known rating schedules a review in 3 days', Boolean(firstSchedule) && firstSchedule.interval === 3 && firstSchedule.reps === 1 && firstSchedule.due === dateKeyOffset(3), JSON.stringify(firstSchedule))

await pB.goto(base + '/fiszki', { waitUntil: 'networkidle' })
const heroActions = (await pB.locator('.flash-hero-actions').innerText()).replace(/\n/g, ' | ')
check('spaced repetition: nothing is due on the same day', !heroActions.includes('Powtórka na dziś'), heroActions)

await pB.evaluate((id) => {
  const state = JSON.parse(localStorage.getItem('agora-wos-progress-v1'))
  state.schedule[id].due = '2020-01-01'
  localStorage.setItem('agora-wos-progress-v1', JSON.stringify(state))
}, firstKnownId)
await pB.goto(base + '/', { waitUntil: 'networkidle' })
const todayCard = pB.locator('.today-item', { hasText: 'Fiszki' })
const todayText = (await todayCard.innerText()).replace(/\n/g, ' | ')
check('spaced repetition: dashboard surfaces a due review', todayText.includes('1 pojęć czeka na powtórkę'), todayText)
check('spaced repetition: dashboard review link opens review mode', stripBase(await todayCard.getAttribute('href')) === '/fiszki?tryb=nauka&powtorka=1', String(await todayCard.getAttribute('href')))
await pB.goto(base + '/fiszki?tryb=nauka&powtorka=1', { waitUntil: 'networkidle' })
await pB.waitForSelector('.flashcard')
const dueCounter = await pB.locator('.study-counter').innerText()
check('spaced repetition: due known card returns in the review deck', dueCounter.includes('Karta 1 z 1'), dueCounter)
await pB.locator('.flashcard').click()
await pB.waitForTimeout(650)
const secondSmall = await pB.locator('.rating-btn--known small').innerText()
check('spaced repetition: next interval grows to 7 days', secondSmall.includes('7 dni'), secondSmall)
await pB.locator('.rating-btn--known').click()
await pB.waitForTimeout(700)
const afterSecond = await pB.evaluate(() => JSON.parse(localStorage.getItem('agora-wos-progress-v1') ?? '{}'))
const secondSchedule = afterSecond.schedule?.[firstKnownId]
check('spaced repetition: successful review extends the schedule', Boolean(secondSchedule) && secondSchedule.interval === 7 && secondSchedule.reps === 2 && secondSchedule.due === dateKeyOffset(7), JSON.stringify(secondSchedule))
await ctxB.close()

// C. Mobile: orientation, active state, touch targets, study layout
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: 'reduce' })
const mp = await mctx.newPage()
watch(mp, 'mobile')
const mobileContrast = []
for (const route of ['/', '/dzialy', '/dzial/III', '/lekcja/III-3', '/lekcja/II-1', '/fiszki', '/fiszki?tryb=przegladaj', '/fiszki?tryb=nauka&lekcja=III-3', '/atlas', '/zadania', '/zadania?dzial=prawo', '/zadania?dzial=prawo&zadanie=wos-2026-06-d-pr-f23-8', '/egzamin']) {
  await mp.goto(base + route, { waitUntil: 'networkidle' })
  await waitForSpecialRoute(mp, route)
  await mp.waitForTimeout(300)
  const result = await mp.evaluate(auditInPage)
  if (result.failCount > 0) mobileContrast.push({ route, failures: result.failures })
}
check('mobile: text contrast passes WCAG AA on all audited pages', mobileContrast.length === 0, JSON.stringify(mobileContrast).slice(0, 700))

await mp.goto(base + '/lekcja/III-3', { waitUntil: 'networkidle' })
await mp.waitForSelector('.lesson-article')
await mp.waitForTimeout(300)
const crumbs = await mp.evaluate(() => {
  const nav = document.querySelector('.lesson-crumbs')
  const links = [...nav.querySelectorAll('a')]
  return { display: getComputedStyle(nav).display, hrefs: links.map((a) => a.getAttribute('href')), heights: links.map((a) => Math.round(a.getBoundingClientRect().height)), text: nav.innerText.replace(/\n/g, ' ') }
})
const crumbHrefs = crumbs.hrefs.map(stripBase)
check('mobile lesson: breadcrumbs link to sections and to the current section', crumbs.display === 'flex' && crumbHrefs.includes('/dzialy') && crumbHrefs.includes('/dzial/III') && crumbs.heights.every((h) => h >= 44), JSON.stringify(crumbs))
await mp.locator('.mobile-lesson-index summary').click()
await mp.waitForTimeout(250)
const mobileIndex = await mp.evaluate(() => {
  const current = document.querySelector('.mobile-lesson-index a.is-current')
  const links = [...document.querySelectorAll('.mobile-lesson-index a')]
  return {
    currentAria: current?.getAttribute('aria-current') ?? '',
    currentBg: current ? getComputedStyle(current).backgroundColor : '',
    currentMarkBg: current ? getComputedStyle(current.querySelector('span')).backgroundColor : '',
    othersAria: links.filter((a) => !a.classList.contains('is-current')).map((a) => a.getAttribute('aria-current')).filter(Boolean).length,
    minHeight: Math.min(...links.map((a) => Math.round(a.getBoundingClientRect().height))),
    count: links.length,
  }
})
check('mobile lesson index: current lesson mirrors the rail state', mobileIndex.currentAria === 'page' && mobileIndex.othersAria === 0 && mobileIndex.currentBg === 'rgb(221, 237, 232)' && mobileIndex.currentMarkBg === 'rgb(47, 111, 98)' && mobileIndex.count === 12, JSON.stringify(mobileIndex))
check('mobile lesson index: every lesson row is at least 44px tall', mobileIndex.minHeight >= 44, JSON.stringify(mobileIndex))

const mobileRoutes = [
  ['/', null],
  ['/dzial/III', null],
  ['/lekcja/III-3', 'open-index'],
  ['/fiszki', null],
  ['/fiszki?tryb=przegladaj', null],
  ['/fiszki?tryb=nauka&lekcja=III-3', null],
  ['/atlas', null],
  ['/zadania', null],
  ['/zadania?dzial=prawo', null],
  ['/zadania?dzial=prawo&zadanie=wos-2026-06-d-pr-f23-8', null],
  ['/egzamin', null],
]
for (const [route, action] of mobileRoutes) {
  await mp.goto(base + route, { waitUntil: 'networkidle' })
  await waitForSpecialRoute(mp, route)
  await mp.waitForTimeout(400)
  if (route.includes('tryb=nauka')) await mp.waitForSelector('.flashcard')
  if (action === 'open-index') {
    await mp.locator('.mobile-lesson-index summary').click()
    await mp.waitForTimeout(250)
    await mp.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await mp.waitForTimeout(250)
  }
  const issues = await mp.evaluate(collectSmallTargets)
  check('mobile touch targets >= 44px: ' + route, issues.length === 0, JSON.stringify(issues.slice(0, 6)))
}

await mp.goto(base + '/fiszki?tryb=nauka&lekcja=III-3', { waitUntil: 'networkidle' })
await mp.waitForSelector('.flashcard')
await mp.waitForTimeout(500)
const frontState = await mp.evaluate(() => {
  const foot = document.querySelector('.flash-controls-foot').getBoundingClientRect()
  const nav = document.querySelector('.mobile-nav').getBoundingClientRect()
  return {
    footBottom: Math.round(foot.bottom), navTop: Math.round(nav.top),
    hintKey: getComputedStyle(document.querySelector('.hint-key')).display,
    hintTouch: getComputedStyle(document.querySelector('.hint-touch')).display,
    hintTouchText: document.querySelector('.hint-touch').textContent,
    arrowHint: getComputedStyle(document.querySelector('.flash-shortcuts > span')).display,
  }
})
check('mobile study: touch hint replaces the keyboard hint', frontState.hintKey === 'none' && frontState.hintTouch !== 'none' && frontState.hintTouchText.includes('Kliknij') && frontState.arrowHint === 'none', JSON.stringify(frontState))
check('mobile study: skip and shuffle controls sit above the bottom nav', frontState.footBottom <= frontState.navTop, JSON.stringify(frontState))
await mp.locator('.flashcard').click()
await mp.waitForTimeout(600)
const backState = await mp.evaluate(() => {
  const known = document.querySelector('.rating-btn--known').getBoundingClientRect()
  const nav = document.querySelector('.mobile-nav').getBoundingClientRect()
  const kbd = document.querySelector('.rating-btn kbd')
  return { knownBottom: Math.round(known.bottom), navTop: Math.round(nav.top), kbdDisplay: kbd ? getComputedStyle(kbd).display : 'none', small: document.querySelector('.rating-btn--known small')?.textContent ?? '' }
})
check('mobile study: both rating buttons fit above the bottom nav without keyboard hints', backState.knownBottom <= backState.navTop && backState.kbdDisplay === 'none', JSON.stringify(backState))
check('mobile study: rating hint announces the spaced interval', backState.small.includes('powtórka za'), backState.small)
await mp.screenshot({ path: path.join(outDir, '70-ux-mobile-study-back.png') })
await mctx.close()

// D. Responsive overflow sweep
const rctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
const rp = await rctx.newPage()
watch(rp, 'sweep')
const sweepRoutes = ['/', '/dzialy', '/dzial/II', '/dzial/XI', '/lekcja/III-3', '/lekcja/XI-1', '/fiszki', '/fiszki?tryb=przegladaj', '/fiszki?tryb=nauka&lekcja=III-3', '/atlas', '/zadania', '/zadania?dzial=prawo', '/zadania?dzial=prawo&zadanie=wos-2026-06-d-pr-f23-8', '/egzamin']
const overflowIssues = []
for (const width of [320, 390, 768, 1024, 1280, 1440]) {
  await rp.setViewportSize({ width, height: 900 })
  for (const route of sweepRoutes) {
    await rp.goto(base + route, { waitUntil: 'networkidle' })
    await waitForSpecialRoute(rp, route)
    await rp.waitForTimeout(120)
    const overflow = await rp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 1) overflowIssues.push(width + 'px ' + route + ' +' + overflow + 'px')
  }
}
check('no horizontal overflow from 320px to 1440px across key routes', overflowIssues.length === 0, JSON.stringify(overflowIssues.slice(0, 10)))
await rctx.close()

await browser.close()

const failed = checks.filter((item) => !item.ok)
const summary = { passed: checks.length - failed.length, failed: failed.length, errors, failures: failed }
fs.writeFileSync(path.join(outDir, 'verify-ux-report.json'), JSON.stringify(summary, null, 2))
console.log(JSON.stringify(summary, null, 2))
process.exit(failed.length || errors.length ? 1 : 0)
