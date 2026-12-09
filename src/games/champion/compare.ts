import type { Champion, GuessResult } from './types'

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
export function compareChampion(guess: Champion, answer: Champion): GuessResult {
  // Delete this line and write your implementation.
  throw new Error(`TODO: compare ${guess.name} with ${answer.name} (see LEARN.md)`)
}
