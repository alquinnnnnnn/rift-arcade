# Learning guide

This project is built so you write the important parts yourself. Each exercise
comes with tests, so you know when you're done without having to guess.

## 0. Get it running

```powershell
npm install        # once, downloads dependencies into node_modules/
npm run dev        # starts the site at http://localhost:5173 (Ctrl+C to stop)
npm test           # runs the tests and re-runs them every time you save
```

Open <http://localhost:5173/#/champion>. Until you finish Exercise 1 you'll see
a "Your turn" box instead of the game. That's on purpose.

## 1. A quick tour

```
scripts/fetch-data.mjs        Downloads champion data from Riot -> src/data/champions.json
src/data/champions.ts         Loads that JSON and builds image URLs
src/lib/daily.ts              Same puzzle for everyone each day, with no server
src/lib/storage.ts            Saves progress in the browser (localStorage)
src/lib/useHashRoute.ts       Tiny router: #/champion -> the champion game
src/games/champion/
  types.ts                    The shapes of our data. READ THIS FIRST.
  compare.ts                  <- EXERCISE 1
  compare.test.ts             The tests for exercise 1
  ChampionGame.tsx            Game screen: state, modes, win panel
  GuessInput.tsx              Search box with keyboard-friendly suggestions
  GuessTable.tsx              The coloured results grid
src/App.tsx                   Top bar, home page, footer
src/index.css                 All styles; colours live at the top in :root
```

Ideas worth noticing as you read:

- **Derived state** (`ChampionGame.tsx`): only the *ids* of your guesses are
  saved. The colours are recalculated from them on every render. Storing less
  means less to get out of sync.
- **Deterministic randomness** (`daily.ts`): hashing the date gives everyone
  the same "random" pick, so a daily game needs no backend at all.
- **Types as documentation** (`types.ts`): `Match` and `Direction` are unions
  of strings, so TypeScript rejects a typo like `'corect'` before you ever run
  the code.

## Exercise 1: `compareChampion` (core logic)

File: `src/games/champion/compare.ts`. Goal: `npm test` shows **13 passed**.

The rules are in the comment above the function. Work in small steps:

1. Make the "guess the answer" test pass first. It's fine to hard-code some
   fields while you get going.
2. Then the text fields (`resource`, `range`, `region`).
3. Then the numbers. Write `direction(guess: number, answer: number): Direction`.
4. Classes last. It's the trickiest part.

<details>
<summary>Hint 1: what does the function return?</summary>

A single object literal with all eight fields of `GuessResult`:
`return { champion: guess, classes: ..., resource: ..., ... }`
</details>

<details>
<summary>Hint 2: classes</summary>

Count how many of the guess's classes are also in the answer's
(`array.filter` + `array.includes`). If that count equals the length of
*both* arrays, it's an exact match. If it's above 0, it's partial.
</details>

<details>
<summary>Hint 3: why compare ids, not names?</summary>

Names are for people and ids are for code. Wukong's id is `MonkeyKing`.
Display names can change, and ids are what the data is keyed by.
</details>

When the tests pass, refresh the browser and play. To see one possible answer,
run `git diff main solution -- src/games/champion/compare.ts`, but only after
you've finished.

## Exercise 2: win streaks (state + storage)

Show "Current streak: 3 · Best: 7" in the win panel for daily mode.

- Store `{ lastWinDate, current, best }` with `load`/`save` from `storage.ts`.
- When a daily game is won: if `lastWinDate` was yesterday, `current + 1`;
  otherwise reset to 1.
- Don't count the same day twice (refreshing after a win must not add 1).
- Bonus: put the "was it yesterday?" logic in its own function and test it,
  like `daily.test.ts` does.

## Exercise 3: hard mode (UI + rules)

Add a third tab, "Hard": you get 6 guesses, and the release year only shows
arrows (no number). If you run out, show the answer and a "better luck
tomorrow" message.

## Exercise 4: new data column (scripts + data)

Pick something from Data Dragon (open
`https://ddragon.leagueoflegends.com/cdn/<patch>/data/en_US/champion.json`),
for example base attack range or move speed. Add it in `fetch-data.mjs`, then
`types.ts`, then `compare.ts` + tests, then a column in `GuessTable.tsx`.
Following one field all the way through the code teaches you how the app
fits together.

## Git habits for this repo

```powershell
git status                     # what changed?
git add -A                     # stage everything
git commit -m "Implement compareChampion"
git push                       # send to GitHub (and redeploy, once hosting is set up)
```

Commit small and often. Each finished exercise is a nice commit.
