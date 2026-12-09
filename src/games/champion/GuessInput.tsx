import { useMemo, useState } from 'react'
import { portraitUrl } from '../../data/champions'
import type { Champion } from './types'

type Props = {
  options: Champion[] // champions not guessed yet
  onGuess: (champion: Champion) => void
  disabled?: boolean
}

// Ignore case, spaces and punctuation so "kaisa" finds "Kai'Sa".
const simplify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

export function GuessInput({ options, onGuess, disabled }: Props) {
  const [text, setText] = useState('')
  const [active, setActive] = useState(0) // highlighted suggestion

  const matches = useMemo(() => {
    const q = simplify(text)
    if (!q) return []
    // Names that START with the query come first, then ones that contain it.
    const starts = options.filter((c) => simplify(c.name).startsWith(q))
    const contains = options.filter((c) => !simplify(c.name).startsWith(q) && simplify(c.name).includes(q))
    return [...starts, ...contains].slice(0, 8)
  }, [text, options])

  const submit = (champion: Champion | undefined) => {
    if (!champion) return
    onGuess(champion)
    setText('')
    setActive(0)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, matches.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      submit(matches[active])
    } else if (e.key === 'Escape') {
      setText('')
    }
  }

  return (
    <div className="guess-input">
      <input
        type="text"
        value={text}
        disabled={disabled}
        placeholder={disabled ? 'Solved!' : 'Type a champion name…'}
        aria-label="Guess a champion"
        role="combobox"
        aria-expanded={matches.length > 0}
        aria-controls="guess-suggestions"
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          setText(e.target.value)
          setActive(0)
        }}
        onKeyDown={onKeyDown}
      />
      {matches.length > 0 && (
        <ul id="guess-suggestions" role="listbox" className="suggestions">
          {matches.map((c, i) => (
            <li
              key={c.id}
              role="option"
              aria-selected={i === active}
              className={i === active ? 'active' : ''}
              onMouseEnter={() => setActive(i)}
              // mousedown (not click) fires before the input loses focus
              onMouseDown={(e) => {
                e.preventDefault()
                submit(c)
              }}
            >
              <img src={portraitUrl(c)} alt="" width={32} height={32} loading="lazy" />
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
