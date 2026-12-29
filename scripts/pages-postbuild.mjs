// Przygotowuje dist/ do hostowania na GitHub Pages:
// - 404.html to kopia index.html, dzięki czemu deep-linki SPA (np. /agora-wos/lekcja/III-3)
//   działają po odświeżeniu strony i po wejściu z bezpośredniego adresu,
// - .nojekyll wyłącza obróbkę Jekylla, gdy dist/ jest publikowany bezpośrednio z gałęzi.
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')
const index = path.join(dist, 'index.html')

if (!fs.existsSync(index)) {
  console.error('Brak dist/index.html — najpierw zbuduj stronę (vite build).')
  process.exit(1)
}

fs.copyFileSync(index, path.join(dist, '404.html'))
fs.writeFileSync(path.join(dist, '.nojekyll'), '')
console.log('GitHub Pages: dist/404.html i dist/.nojekyll gotowe.')
