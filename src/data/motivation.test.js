import { describe, expect, it } from 'vitest'
import { PHRASES, phaseOf, phraseFor, streakPhrase } from './motivation'

describe('motivation', () => {
  it('picks the phase from the fasting progress', () => {
    expect(phaseOf({ mode: 'idle' })).toBe('idle')
    expect(phaseOf({ mode: 'eat' })).toBe('eat')
    expect(phaseOf({ mode: 'fast', progress: 0.1, remaining: 1 })).toBe('start')
    expect(phaseOf({ mode: 'fast', progress: 0.5, remaining: 1 })).toBe('middle')
    expect(phaseOf({ mode: 'fast', progress: 0.7, remaining: 1 })).toBe('late')
    expect(phaseOf({ mode: 'fast', progress: 0.95, remaining: 1 })).toBe('final')
    expect(phaseOf({ mode: 'fast', progress: 1, remaining: 0 })).toBe('done')
  })

  it('keeps the same phrase all day', () => {
    const morning = new Date(2026, 11, 9, 8).getTime()
    const night = new Date(2026, 11, 9, 23).getTime()
    expect(phraseFor({ mode: 'idle' }, morning)).toBe(phraseFor({ mode: 'idle' }, night))
    expect(PHRASES.idle).toContain(phraseFor({ mode: 'idle' }, morning))
  })

  it('cheers the streak', () => {
    expect(streakPhrase(0)).toMatch('فرصة')
    expect(streakPhrase(3)).toMatch('3 أيام')
    expect(streakPhrase(7)).toMatch('أسبوع')
  })
})
