// Downloads champion data from Riot's public sources and writes a compact
// JSON file the game can import. Re-run this every patch:  npm run fetch-data
//
// Sources (both free, no API key):
//   - Data Dragon: classes, resource, stats, portraits
//   - Universe (lore site): region + release date
import { writeFile } from 'node:fs/promises'

const DDRAGON = 'https://ddragon.leagueoflegends.com'
const UNIVERSE = 'https://universe-meeps.leagueoflegends.com/v1/en_us/search/index.json'

const getJson = async (url) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} for ${url}`)
  return res.json()
}

// "Kai'Sa" -> "kaisa", "Nunu & Willump" -> "nunuwillump"
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

const [version] = await getJson(`${DDRAGON}/api/versions.json`)
const dd = await getJson(`${DDRAGON}/cdn/${version}/data/en_US/champion.json`)
const universe = await getJson(UNIVERSE)

const lore = new Map(universe.champions.map((c) => [normalize(c.name), c]))
// A few names differ between the two sources.
const aliases = { nunuwillump: 'nunu', renataglasc: 'renata' }

const prettyRegion = (slug) =>
  slug ? slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') : 'Runeterra'

const missing = []
const champions = Object.values(dd.data).map((c) => {
  const key = normalize(c.name)
  const u = lore.get(key) ?? lore.get(aliases[key]) ?? lore.get(normalize(c.id))
  if (!u) missing.push(c.name)
  return {
    id: c.id,
    name: c.name,
    title: c.title,
    classes: c.tags,
    resource: c.partype || 'None',
    range: c.stats.attackrange >= 300 ? 'Ranged' : 'Melee',
    region: prettyRegion(u?.['associated-faction-slug']),
    releaseYear: u ? new Date(u['release-date']).getUTCFullYear() : 0,
    difficulty: c.info.difficulty,
  }
})

champions.sort((a, b) => a.name.localeCompare(b.name))
await writeFile(
  new URL('../src/data/champions.json', import.meta.url),
  JSON.stringify({ version, champions }, null, 2),
)
if (!missing.length) console.log(`Wrote ${champions.length} champions (patch ${version}).`)
if (missing.length) {
  // Fail loudly: a champion with no region/year would break the game's clues.
  console.error('No lore match for:', missing.join(', '), '- add them to aliases above.')
  process.exit(1)
}
