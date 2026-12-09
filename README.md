# Rift Arcade

Daily League of Legends guessing games in the browser. Free to play, free to host.

| Game | Status |
|---|---|
| Champion: guess from class, resource, range, region, release year, difficulty | Playable |
| Pixel: name the champion from pixelated splash art | Planned |
| Item / Lore | Planned |
| Draw & Guess: multiplayer drawing lobby | Planned |

## Develop

```powershell
npm install
npm run dev          # http://localhost:5173
npm test             # unit tests (Vitest)
npm run fetch-data   # refresh champion data after a new patch
npm run build        # production build into dist/
```

New here? Start with [LEARN.md](LEARN.md).

## Stack

Vite + React + TypeScript. Static site, so it can be hosted free on Cloudflare
Pages. Champion data and images come from Riot's public
[Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) and the
Universe lore site.

## Legal

Rift Arcade isn't endorsed by Riot Games and doesn't reflect the views or
opinions of Riot Games or anyone officially involved in producing or managing
Riot Games properties. Riot Games, and all associated properties are trademarks
or registered trademarks of Riot Games, Inc.
