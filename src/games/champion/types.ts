// Shape of one champion, as written by scripts/fetch-data.mjs.
export type Champion = {
  id: string // Data Dragon id, used for image URLs ("MonkeyKing" for Wukong!)
  name: string // Display name ("Wukong")
  title: string
  classes: string[] // e.g. ["Marksman", "Mage"]
  resource: string // "Mana", "Energy", "None", ...
  range: 'Melee' | 'Ranged'
  region: string // "Bandle City", "Unaffiliated", ...
  releaseYear: number
  difficulty: number // 1-10
}

// How close a guessed value is to the answer's value.
//   correct -> exactly the same
//   partial -> some overlap (only possible for lists, like classes)
//   wrong   -> nothing in common
export type Match = 'correct' | 'partial' | 'wrong'

// For numbers: where the ANSWER is compared to your guess.
//   higher -> the answer's number is bigger than the one you guessed
//   lower  -> the answer's number is smaller
//   equal  -> same number
export type Direction = 'higher' | 'lower' | 'equal'

export type GuessResult = {
  champion: Champion // the champion that was guessed
  classes: Match
  resource: Match
  range: Match
  region: Match
  releaseYear: Direction
  difficulty: Direction
  isWin: boolean // true when the guess IS the answer
}
