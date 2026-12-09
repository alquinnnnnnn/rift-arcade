import { portraitUrl } from '../../data/champions'
import type { Direction, GuessResult, Match } from './types'

const COLUMNS = ['Champion', 'Class', 'Resource', 'Range', 'Region', 'Released', 'Difficulty']

// A number cell is "correct" only when equal; otherwise show an arrow.
const numberMatch = (d: Direction): Match => (d === 'equal' ? 'correct' : 'wrong')
const ARROW: Record<Direction, string> = { higher: '▲', lower: '▼', equal: '' }
const ARROW_LABEL: Record<Direction, string> = { higher: 'answer is higher', lower: 'answer is lower', equal: 'exact' }

function Cell({ match, children, label }: { match: Match; children: React.ReactNode; label?: string }) {
  return (
    <div className={`cell ${match}`} role="cell" aria-label={label}>
      {children}
    </div>
  )
}

export function GuessTable({ results }: { results: GuessResult[] }) {
  if (results.length === 0) return null

  return (
    <div className="guess-table" role="table" aria-label="Your guesses">
      <div className="row header" role="row">
        {COLUMNS.map((c) => (
          <div key={c} role="columnheader">
            {c}
          </div>
        ))}
      </div>
      {/* Newest guess on top; the key makes React animate only the new row. */}
      {[...results].reverse().map((r) => {
        const c = r.champion
        return (
          <div className="row guess" role="row" key={c.id}>
            <div className="cell portrait" role="cell" title={c.name}>
              <img src={portraitUrl(c)} alt={c.name} width={56} height={56} />
            </div>
            <Cell match={r.classes}>{c.classes.join(', ')}</Cell>
            <Cell match={r.resource}>{c.resource}</Cell>
            <Cell match={r.range}>{c.range}</Cell>
            <Cell match={r.region}>{c.region}</Cell>
            <Cell match={numberMatch(r.releaseYear)} label={`${c.releaseYear}, ${ARROW_LABEL[r.releaseYear]}`}>
              {c.releaseYear} <span className="arrow">{ARROW[r.releaseYear]}</span>
            </Cell>
            <Cell match={numberMatch(r.difficulty)} label={`${c.difficulty}, ${ARROW_LABEL[r.difficulty]}`}>
              {c.difficulty}/10 <span className="arrow">{ARROW[r.difficulty]}</span>
            </Cell>
          </div>
        )
      })}
    </div>
  )
}
