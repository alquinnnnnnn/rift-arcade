import { isYesterday } from './daily'

/** What we save in the browser for daily-mode streaks. */
export interface Streak {
  lastWinDate: string | null   // like "2026-12-12", or null if you've never won
  current: number
  best: number
}

/** The streak after winning on `today`. It never changes the old object. */
export function recordWin(streak: Streak, today: string): Streak {
  // Already won today? Then nothing changes.
  if (streak.lastWinDate === today) {
    return streak
  }

  // Won yesterday: keep going. Otherwise: start over.
  const current = streak.lastWinDate !== null && isYesterday(streak.lastWinDate, today) ? streak.current + 1 : 1

  return {
    lastWinDate: today,
    current,
    best: Math.max(streak.best, current),
  }
}