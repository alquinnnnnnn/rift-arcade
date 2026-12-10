
/**
 * EXERCISE 1: compare a guessed champion with today's answer.
 *
 * This decides every cell colour and arrow in the guess table, so the whole
 * game depends on it. Read LEARN.md first, then run `npm test` and make the
 * tests in compare.test.ts pass.
 *
 * Rules:
 *   - resource, range, region: 'correct' if equal, otherwise 'wrong'
 *   - classes: 'correct' if both have exactly the same classes (order doesn't
 *     matter), 'partial' if they share at least one, otherwise 'wrong'
 *   - releaseYear, difficulty: 'higher' if the ANSWER's value is bigger than
 *     the guess's, 'lower' if smaller, 'equal' if the same
 *   - isWin: the guess is the same champion as the answer (compare ids)
 *
 * Tip: write a small helper for the numbers so you don't repeat yourself.
 */
import type { Champion, Direction, GuessResult, Match } from './types'

function direction(guess: number, answer: number): Direction {
    if (answer > guess) return 'higher'
  if (answer < guess) return 'lower'
  return 'equal'
}


export function compareChampion(guess: Champion, answer: Champion): GuessResult {
  const shared = guess.classes.filter((c) => answer.classes.includes(c))
  let classes: Match = 'wrong'
  if (shared.length === answer.classes.length && shared.length === guess.classes.length){
    classes = 'correct'
  } else if (shared.length > 0) {
    classes = 'partial'
  }
  return {
    champion: guess,
    classes: classes,
    resource: guess.resource === answer.resource ? 'correct' : 'wrong',
    range: guess.range === answer.range ? 'correct' : 'wrong',
    region: guess.region === answer.region ? 'correct' : 'wrong',
    releaseYear: direction(guess.releaseYear, answer.releaseYear),
    difficulty: direction(guess.difficulty, answer.difficulty),
    isWin: guess.id === answer.id,
  }
}
