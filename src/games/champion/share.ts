import type { GuessResult, Match } from './types'

const SQUARE: Record<Match, string> = { correct: '🟩', partial: '🟨', wrong: '🟥' }
const num = (d: GuessResult['releaseYear']) => (d === 'equal' ? '🟩' : d === 'higher' ? '⬆️' : '⬇️')

/** Spoiler-free text grid people can paste into Discord. */
export function shareText(results: GuessResult[], label: string): string {
  const rows = results.map((r) =>
    [r.classes, r.resource, r.range, r.region].map((m) => SQUARE[m]).join('') +
    num(r.releaseYear) +
    num(r.difficulty),
  )
  return [`Rift Arcade · Champion ${label} · ${results.length} ${results.length === 1 ? 'guess' : 'guesses'}`, ...rows].join('\n')
}
