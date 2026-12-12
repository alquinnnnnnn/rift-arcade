import { describe, expect, it } from 'vitest'
import { recordWin } from './streak'

describe('recordWin', () => {
  it('starts at 1 on your first win', () => {
    const fresh = { lastWinDate: null, current: 0, best: 0 }
    expect(recordWin(fresh, '2026-12-12')).toEqual({ lastWinDate: '2026-12-12', current: 1, best: 1 })
  })

  it('adds 1 when you also won yesterday', () => {
    const before = { lastWinDate: '2026-12-11', current: 3, best: 7 }
    expect(recordWin(before, '2026-12-12')).toEqual({ lastWinDate: '2026-12-12', current: 4, best: 7 })
  })

  it('resets to 1 when you missed a day', () => {
    const before = { lastWinDate: '2026-12-09', current: 3, best: 7 }
    expect(recordWin(before, '2026-12-12')).toEqual({ lastWinDate: '2026-12-12', current: 1, best: 7 })
  })

  it('does not count the same day twice', () => {
    const before = { lastWinDate: '2026-12-12', current: 4, best: 7 }
    expect(recordWin(before, '2026-12-12')).toEqual(before)
  })

  it('raises best when current goes past it', () => {
    const before = { lastWinDate: '2026-12-11', current: 7, best: 7 }
    expect(recordWin(before, '2026-12-12')).toEqual({ lastWinDate: '2026-12-12', current: 8, best: 8 })
  })
})