import { describe, expect, it } from 'vitest'
import { compareChampion } from './compare'
import type { Champion } from './types'

// Small fake champions keep the tests readable and independent of real data.
const make = (overrides: Partial<Champion>): Champion => ({
  id: 'Test',
  name: 'Test',
  title: 'the Tester',
  classes: ['Mage'],
  resource: 'Mana',
  range: 'Ranged',
  region: 'Ionia',
  releaseYear: 2015,
  difficulty: 5,
  ...overrides,
})

describe('compareChampion', () => {
  it('marks everything correct when you guess the answer', () => {
    const teemo = make({ id: 'Teemo', name: 'Teemo' })
    const result = compareChampion(teemo, teemo)

    expect(result.isWin).toBe(true)
    expect(result.classes).toBe('correct')
    expect(result.resource).toBe('correct')
    expect(result.range).toBe('correct')
    expect(result.region).toBe('correct')
    expect(result.releaseYear).toBe('equal')
    expect(result.difficulty).toBe('equal')
  })

  it('returns the guessed champion in the result', () => {
    const guess = make({ id: 'Ahri' })
    const answer = make({ id: 'Annie' })
    expect(compareChampion(guess, answer).champion).toBe(guess)
  })

  it('is not a win when the ids differ, even if every stat matches', () => {
    const result = compareChampion(make({ id: 'Lux' }), make({ id: 'Seraphine' }))
    expect(result.isWin).toBe(false)
  })

  it('marks plain text fields wrong when they differ', () => {
    const guess = make({ id: 'A', resource: 'Energy', range: 'Melee', region: 'Noxus' })
    const answer = make({ id: 'B', resource: 'Mana', range: 'Ranged', region: 'Demacia' })
    const result = compareChampion(guess, answer)

    expect(result.resource).toBe('wrong')
    expect(result.range).toBe('wrong')
    expect(result.region).toBe('wrong')
  })

  describe('classes', () => {
    it('is correct for the same classes in a different order', () => {
      const guess = make({ id: 'A', classes: ['Mage', 'Support'] })
      const answer = make({ id: 'B', classes: ['Support', 'Mage'] })
      expect(compareChampion(guess, answer).classes).toBe('correct')
    })

    it('is partial when some classes overlap', () => {
      const guess = make({ id: 'A', classes: ['Mage', 'Assassin'] })
      const answer = make({ id: 'B', classes: ['Mage'] })
      expect(compareChampion(guess, answer).classes).toBe('partial')
    })

    it('is partial when the answer has an extra class', () => {
      const guess = make({ id: 'A', classes: ['Marksman'] })
      const answer = make({ id: 'B', classes: ['Marksman', 'Mage'] })
      expect(compareChampion(guess, answer).classes).toBe('partial')
    })

    it('is wrong when nothing overlaps', () => {
      const guess = make({ id: 'A', classes: ['Tank'] })
      const answer = make({ id: 'B', classes: ['Assassin', 'Mage'] })
      expect(compareChampion(guess, answer).classes).toBe('wrong')
    })
  })

  describe('numbers point toward the answer', () => {
    it('says higher when the answer is newer / harder', () => {
      const guess = make({ id: 'A', releaseYear: 2009, difficulty: 2 })
      const answer = make({ id: 'B', releaseYear: 2020, difficulty: 9 })
      const result = compareChampion(guess, answer)

      expect(result.releaseYear).toBe('higher')
      expect(result.difficulty).toBe('higher')
    })

    it('says lower when the answer is older / easier', () => {
      const guess = make({ id: 'A', releaseYear: 2024, difficulty: 8 })
      const answer = make({ id: 'B', releaseYear: 2011, difficulty: 3 })
      const result = compareChampion(guess, answer)

      expect(result.releaseYear).toBe('lower')
      expect(result.difficulty).toBe('lower')
    })
  })
})
