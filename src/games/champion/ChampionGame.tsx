import { useEffect, useMemo, useState } from 'react'
import { champions, getChampion, portraitUrl } from '../../data/champions'
import { msUntilNextDay, pickDaily, todayKey } from '../../lib/daily'
import { load, save } from '../../lib/storage'
import { compareChampion } from './compare'
import { GuessInput } from './GuessInput'
import { GuessTable } from './GuessTable'
import { shareText } from './share'
import type { Champion, GuessResult } from './types'

type Mode = 'daily' | 'unlimited'
type UnlimitedState = { answerId: string; guesses: string[] }

const randomChampion = () => champions[Math.floor(Math.random() * champions.length)]

export function ChampionGame() {
  const [mode, setMode] = useState<Mode>(() => load('champion:mode', 'daily'))
  const dateKey = todayKey()

  // Daily: answer comes from the date; guesses are saved per day.
  const dailyKey = `champion:daily:${dateKey}`
  const [dailyGuesses, setDailyGuesses] = useState<string[]>(() => load(dailyKey, []))
  const dailyAnswer = useMemo(() => pickDaily(champions, dateKey, 'champion'), [dateKey])

  // Unlimited: a random answer that's saved, so refreshing doesn't reroll it.
  const [unlimited, setUnlimited] = useState<UnlimitedState>(() =>
    load('champion:unlimited', { answerId: randomChampion().id, guesses: [] }),
  )

  useEffect(() => save('champion:mode', mode), [mode])
  useEffect(() => save(dailyKey, dailyGuesses), [dailyKey, dailyGuesses])
  useEffect(() => save('champion:unlimited', unlimited), [unlimited])

  const answer = mode === 'daily' ? dailyAnswer : (getChampion(unlimited.answerId) ?? dailyAnswer)
  const guessIds = mode === 'daily' ? dailyGuesses : unlimited.guesses

  // Results are DERIVED from the guess ids every render, never stored. That's
  // why fixing compare.ts instantly fixes saved games too.
  const { results, error } = useMemo(() => {
    try {
      const guessed = guessIds.map(getChampion).filter((c): c is Champion => !!c)
      return { results: guessed.map((g) => compareChampion(g, answer)), error: null }
    } catch (e) {
      return { results: [] as GuessResult[], error: e instanceof Error ? e.message : String(e) }
    }
  }, [guessIds, answer])

  const solved = results.some((r) => r.isWin)
  const remaining = useMemo(() => champions.filter((c) => !guessIds.includes(c.id)), [guessIds])

  const guess = (c: Champion) => {
    if (mode === 'daily') setDailyGuesses((g) => [...g, c.id])
    else setUnlimited((u) => ({ ...u, guesses: [...u.guesses, c.id] }))
  }

  const newUnlimited = () => setUnlimited({ answerId: randomChampion().id, guesses: [] })

  return (
    <section className="game">
      <header className="game-head">
        <h1>Champion</h1>
        <p className="muted">Guess the League champion. Every guess reveals how close you are.</p>
        <div className="tabs" role="tablist">
          {(['daily', 'unlimited'] as const).map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>
              {m === 'daily' ? 'Daily' : 'Unlimited'}
            </button>
          ))}
        </div>
      </header>

      {error ? (
        <ExerciseBanner />
      ) : (
        <>
          {solved ? (
            <WinPanel
              answer={answer}
              results={results}
              mode={mode}
              label={mode === 'daily' ? dateKey : 'Unlimited'}
              onNext={newUnlimited}
            />
          ) : (
            <GuessInput options={remaining} onGuess={guess} />
          )}
          <Legend />
          <GuessTable results={results} />
        </>
      )}
    </section>
  )
}

function WinPanel(props: { answer: Champion; results: GuessResult[]; mode: Mode; label: string; onNext: () => void }) {
  const { answer, results, mode, label, onNext } = props
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareText(results, label))
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard can be blocked; nothing else to do
    }
  }

  return (
    <div className="win">
      <img src={portraitUrl(answer)} alt="" width={88} height={88} />
      <div>
        <p className="eyebrow">Solved in {results.length} {results.length === 1 ? 'guess' : 'guesses'}</p>
        <h2>{answer.name}</h2>
        <p className="muted">{answer.title}</p>
        <div className="win-actions">
          <button onClick={copy}>{copied ? 'Copied!' : 'Share result'}</button>
          {mode === 'unlimited' ? <button className="ghost" onClick={onNext}>Play again</button> : <Countdown />}
        </div>
      </div>
    </div>
  )
}

function Countdown() {
  const [ms, setMs] = useState(msUntilNextDay)
  useEffect(() => {
    const t = setInterval(() => setMs(msUntilNextDay()), 1000)
    return () => clearInterval(t) // cleanup stops the timer when we leave the page
  }, [])
  const s = Math.floor(ms / 1000)
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <span className="muted countdown">
      Next champion in {pad(Math.floor(s / 3600))}:{pad(Math.floor((s % 3600) / 60))}:{pad(s % 60)}
    </span>
  )
}

function Legend() {
  return (
    <ul className="legend" aria-label="Colour key">
      <li><i className="correct" /> Match</li>
      <li><i className="partial" /> Partial</li>
      <li><i className="wrong" /> No match</li>
      <li>▲▼ Answer is higher / lower</li>
    </ul>
  )
}

// The error text isn't shown here: it can contain the answer's name.
function ExerciseBanner() {
  return (
    <div className="exercise">
      <p className="eyebrow">Your turn</p>
      <h2>The game needs its brain</h2>
      <p>
        Open <code>src/games/champion/compare.ts</code> and implement <code>compareChampion</code>. Run{' '}
        <code>npm test</code> in a terminal; when every test passes, this page comes to life.
      </p>
    </div>
  )
}
