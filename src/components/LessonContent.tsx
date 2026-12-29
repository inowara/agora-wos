import { Fragment, type ReactNode } from 'react'

export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return <em key={index}>{part.slice(1, -1)}</em>
        }
        return <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}

export interface TocEntry {
  id: string
  label: string
}

function cleanHeading(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').trim()
}

export function extractToc(content: string): TocEntry[] {
  const entries: TocEntry[] = []
  const lines = content.split(/\r?\n/)
  let index = 0
  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed.startsWith('## ')) {
      index += 1
      entries.push({ id: `sekcja-${index}`, label: cleanHeading(trimmed.slice(3)) })
    }
  }
  return entries
}

type CalloutTone = 'remember' | 'exam' | 'example' | 'note'

function calloutTone(label: string): CalloutTone {
  const lower = label.toLowerCase()
  if (lower.includes('zapamiętaj') || lower.includes('definicja')) return 'remember'
  if (lower.includes('maturze') || lower.includes('uwaga')) return 'exam'
  if (lower.includes('przykład')) return 'example'
  return 'note'
}

function renderCallout(raw: string, key: number): ReactNode {
  const text = raw.replace(/^>\s?/, '').trim()
  const match = text.match(/^\*\*([^*]+?):\*\*\s*([\s\S]*)$/) ?? text.match(/^\*\*([^*]+?)\*\*\s*([\s\S]*)$/)
  if (match) {
    const label = match[1].trim()
    const body = match[2].trim()
    const tone = calloutTone(label)
    return (
      <aside key={key} className={`callout callout--${tone}`}>
        <div className="callout-label">{label}</div>
        <p>
          <Inline text={body} />
        </p>
      </aside>
    )
  }
  return (
    <aside key={key} className="callout callout--note">
      <p>
        <Inline text={text} />
      </p>
    </aside>
  )
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

function splitBlocks(content: string): string[] {
  const blocks: string[] = []
  let current: string[] = []
  const flush = () => {
    if (current.length) {
      blocks.push(current.join('\n'))
      current = []
    }
  }
  for (const line of content.replace(/\r\n/g, '\n').split('\n')) {
    if (line.trim() === '') flush()
    else current.push(line)
  }
  flush()
  return blocks
}

export function LessonContent({ content }: { content: string }) {
  const blocks = splitBlocks(content)
  let headingIndex = 0
  return (
    <div className="lesson-prose">
      {blocks.map((block, blockIndex) => {
        const lines = block.split('\n').map((line) => line.trimEnd())
        const first = lines[0].trim()

        if (first.startsWith('## ')) {
          headingIndex += 1
          return (
            <h2 key={blockIndex} id={`sekcja-${headingIndex}`} className="lesson-h2">
              <span className="lesson-h2-index">{String(headingIndex).padStart(2, '0')}</span>
              <span>
                <Inline text={first.slice(3)} />
              </span>
            </h2>
          )
        }

        if (first.startsWith('### ')) {
          return (
            <h3 key={blockIndex} className="lesson-h3">
              <Inline text={first.slice(4)} />
            </h3>
          )
        }

        if (lines.every((line) => line.trim().startsWith('> '))) {
          return renderCallout(lines.map((line) => line.trim()).join(' '), blockIndex)
        }

        if (lines.every((line) => /^[-*]\s+/.test(line.trim()))) {
          return (
            <ul key={blockIndex} className="lesson-list">
              {lines.map((line, index) => (
                <li key={index}>
                  <Inline text={line.trim().replace(/^[-*]\s+/, '')} />
                </li>
              ))}
            </ul>
          )
        }

        if (lines.every((line) => /^\d+\.\s+/.test(line.trim()))) {
          return (
            <ol key={blockIndex} className="lesson-list lesson-list--ordered">
              {lines.map((line, index) => (
                <li key={index}>
                  <Inline text={line.trim().replace(/^\d+\.\s+/, '')} />
                </li>
              ))}
            </ol>
          )
        }

        if (lines.length >= 2 && lines[0].trim().startsWith('|') && /^\|?\s*:?-{3,}/.test(lines[1].trim())) {
          const headers = parseTableRow(lines[0])
          const rows = lines.slice(2).map(parseTableRow)
          return (
            <div key={blockIndex} className="table-wrap">
              <table className="lesson-table">
                <thead>
                  <tr>
                    {headers.map((header, index) => (
                      <th key={index}>
                        <Inline text={header} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>
                          <Inline text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }

        return (
          <p key={blockIndex}>
            <Inline text={lines.map((line) => line.trim()).join(' ')} />
          </p>
        )
      })}
    </div>
  )
}