import { patch } from './data/champions'
import { ChampionGame } from './games/champion/ChampionGame'
import { useHashRoute } from './lib/useHashRoute'

// Every game in the arcade. Add new ones here as you build them.
const GAMES = [
  { id: 'champion', name: 'Champion', blurb: 'Guess the champion from class, region, release year and more.', ready: true },
  { id: 'pixel', name: 'Pixel', blurb: 'Splash art starts as a few blocky pixels. Name it before it sharpens.', ready: false },
  { id: 'item', name: 'Item', blurb: 'Cost, stats and build path. Find the item.', ready: false },
  { id: 'lore', name: 'Lore', blurb: 'Read a line from a bio. Whose story is it?', ready: false },
  { id: 'draw', name: 'Draw & Guess', blurb: 'Multiplayer: one player draws a champion, the lobby races to guess it.', ready: false },
]

export default function App() {
  const route = useHashRoute()

  return (
    <div className="shell">
      <nav className="topbar">
        <a href="#/" className="brand">
          Rift <span>Arcade</span>
        </a>
        <div className="nav-links">
          {GAMES.filter((g) => g.ready).map((g) => (
            <a key={g.id} href={`#/${g.id}`} className={route === g.id ? 'on' : ''}>
              {g.name}
            </a>
          ))}
        </div>
      </nav>

      <main>{route === 'champion' ? <ChampionGame /> : <Home />}</main>

      <footer>
        <p>
          Rift Arcade isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone
          officially involved in producing or managing Riot Games properties. Riot Games, and all associated
          properties are trademarks or registered trademarks of Riot Games, Inc.
        </p>
        <p className="muted">Data from patch {patch}.</p>
      </footer>
    </div>
  )
}

function Home() {
  return (
    <section className="home">
      <h1>
        Daily League puzzles, <em>and a few ways to embarrass your friends.</em>
      </h1>
      <div className="cards">
        {GAMES.map((g) =>
          g.ready ? (
            <a key={g.id} href={`#/${g.id}`} className="card">
              <h2>{g.name}</h2>
              <p>{g.blurb}</p>
              <span className="play">Play →</span>
            </a>
          ) : (
            <div key={g.id} className="card soon" aria-disabled="true">
              <h2>{g.name}</h2>
              <p>{g.blurb}</p>
              <span className="play">Coming soon</span>
            </div>
          ),
        )}
      </div>
    </section>
  )
}
