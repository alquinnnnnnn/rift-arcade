// Picks "today's" puzzle without a server.
//
// Every player's browser turns today's date (in UTC, so everyone flips at the
// same moment) into the same number, so everyone gets the same champion.

/** "2026-12-10" for the current UTC day. */
export function todayKey(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10)
}

/**
 * FNV-1a: a tiny, well-known hash. It turns any string into a 32-bit number,
 * and similar strings ("...-10" vs "...-11") give very different numbers.
 */
export function hashString(text: string): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0 // force unsigned
}

/**
 * Same date + same salt always gives the same item. The salt lets each game
 * (champion, item, lore...) have a different answer on the same day.
 */
export function pickDaily<T>(items: readonly T[], dateKey: string, salt: string): T {
  return items[hashString(`${salt}:${dateKey}`) % items.length]
}

/** Milliseconds until the next UTC midnight, for the "next puzzle in" timer. */
export function msUntilNextDay(now: Date = new Date()): number {
  const next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)
  return next - now.getTime()
}
