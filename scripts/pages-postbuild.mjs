// Przygotowuje dist/ do hostowania na GitHub Pages:
// - dla każdej trasy SPA tworzy katalog z kopią index.html (np. lekcja/III-3/index.html), dzięki czemu
//   bezpośrednie linki i odświeżenie strony dostają kod 200, a nie 404 z fallbacku,
// - 404.html to kopia index.html dla nieznanych adresów (aplikacja przekierowuje wtedy na pulpit),
// - .nojekyll wyłącza obróbkę Jekylla, gdy dist/ jest publikowany bezpośrednio z gałęzi.
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.resolve('dist')
const index = path.join(dist, 'index.html')

if (!fs.existsSync(index)) {
  console.error('Brak dist/index.html — najpierw zbuduj stronę (vite build).')
  process.exit(1)
}

const html = fs.readFileSync(index, 'utf8')

// Trasy statyczne (bez parametrów) — zgodne z <Routes> w src/App.tsx.
const routes = ['dzialy', 'fiszki', 'atlas', 'zadania', 'egzamin']

// Działy: id z metadanych sekcji (np. id: 'III').
const metaSrc = fs.readFileSync(path.join(root, 'src/data/sections-meta.ts'), 'utf8')
const sectionIds = [...metaSrc.matchAll(/^\s{4}id: '([IVX]+)',$/gm)].map((match) => match[1])

// Lekcje: id z plików sekcji (np. id: 'III-3' na początku obiektu lekcji).
const sectionsDir = path.join(root, 'src/data/sections')
const lessonIds = []
for (const file of fs.readdirSync(sectionsDir).filter((name) => /^s\d+-.*\.ts$/.test(name)).sort()) {
  const src = fs.readFileSync(path.join(sectionsDir, file), 'utf8')
  for (const match of src.matchAll(/^\s{4}id: '([IVX]+-\d+)',$/gm)) lessonIds.push(match[1])
}

if (sectionIds.length === 0 || lessonIds.length === 0) {
  console.error('Nie udało się odczytać listy działów lub lekcji ze źródeł — sprawdź format plików w src/data.')
  process.exit(1)
}

for (const id of sectionIds) routes.push(`dzial/${id}`)
for (const id of lessonIds) routes.push(`lekcja/${id}`)

for (const route of routes) {
  const dir = path.join(dist, ...route.split('/'))
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
}

fs.copyFileSync(index, path.join(dist, '404.html'))
fs.writeFileSync(path.join(dist, '.nojekyll'), '')
console.log(
  `GitHub Pages: ${routes.length} tras (${sectionIds.length} działów, ${lessonIds.length} lekcji), 404.html i .nojekyll gotowe.`,
)
