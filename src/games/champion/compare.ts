import type { Champion, Direction, GuessResult, Match } from './types'

// Reference solution. Try the exercise on `main` before reading this!

const same = <T>(a: T, b: T): Match => (a === b ? 'correct' : 'wrong')

function overlap(guess: string[], answer: string[]): Match {
  const shared = guess.filter((c) => answer.includes(c)).length
  if (shared === guess.length && shared === answer.length) return 'correct'
  return shared > 0 ? 'partial' : 'wrong'
}

function direction(guess: number, answer: number): Direction {
  if (answer > guess) return 'higher'
  if (answer < guess) return 'lower'
  return 'equal'
}

export function compareChampion(guess: Champion, answer: Champion): GuessResult {
  return {
    champion: guess,
    classes: overlap(guess.classes, answer.classes),
    resource: same(guess.resource, answer.resource),
    range: same(guess.range, answer.range),
    region: same(guess.region, answer.region),
    releaseYear: direction(guess.releaseYear, answer.releaseYear),
    difficulty: direction(guess.difficulty, answer.difficulty),
    isWin: guess.id === answer.id,
  }
}
