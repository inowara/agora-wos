import fs from 'node:fs'
import path from 'node:path'

const cke = fs
  .readFileSync('research/cke_wymagania_wos.txt', 'utf8')
  .split(/\r?\n/)
  .filter((line) => !/^===== PAGE \d+ =====$/.test(line.trim()))
  .filter((line) => !/^Dziennik Ustaw/.test(line.trim()))
  .filter((line) => !/^– \d+ –$/.test(line.trim()))
  .filter((line) => !/^Poz\. 1019$/.test(line.trim()))
  .join('\n')

const norm = (value) => value.toLowerCase().replace(/[^a-ząćęłńóśźż0-9]/g, '')
const ckeNorm = norm(cke)
const dir = 'src/data/sections'
let checked = 0
let mismatches = 0

for (const file of fs.readdirSync(dir).sort()) {
  const source = fs.readFileSync(path.join(dir, file), 'utf8')
  const lessons = [...source.matchAll(/id: '([IVX]+-\d+)',[\s\S]*?official: '([^']+)'/g)]
  for (const [, id, official] of lessons) {
    checked += 1
    if (!ckeNorm.includes(norm(official))) {
      mismatches += 1
      console.error(`MISMATCH ${id} (${file}): ${official.slice(0, 140)}`)
    }
  }
}

console.log(`official requirements matched: ${checked - mismatches}/${checked}`)
process.exit(mismatches ? 1 : 0)