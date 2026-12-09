import { describe, expect, it } from 'vitest'
import { HOUR } from './time'
import { getStatus, isComplete } from './fasting'
import { initialState, reducer } from '../store/fasting'

const start = new Date(2026, 11, 8, 20).getTime()

describe('fasting', () => {
  it('is idle before the first fast', () => {
    expect(getStatus(initialState, start).mode).toBe('idle')
  })

  it('tracks a running fast', () => {
    const state = reducer(initialState, { type: 'start', at: start })
    const status = getStatus(state, start + 10 * HOUR)
    expect(status.mode).toBe('fast')
    expect(status.progress).toBeCloseTo(10 / 16)
    expect(status.remaining).toBe(6 * HOUR)
    expect(status.end).toBe(start + 16 * HOUR)
  })

  it('opens the eating window after ending a fast', () => {
    let state = reducer(initialState, { type: 'start', at: start })
    state = reducer(state, { type: 'end', at: start + 16 * HOUR })
    const status = getStatus(state, start + 20 * HOUR)
    expect(status.mode).toBe('eat')
    expect(status.remaining).toBe(4 * HOUR)
    expect(isComplete(state.history[0])).toBe(true)
  })

  it('marks a short fast as incomplete', () => {
    let state = reducer(initialState, { type: 'start', at: start })
    state = reducer(state, { type: 'end', at: start + 13 * HOUR })
    expect(isComplete(state.history[0])).toBe(false)
  })

  it('ignores a second start and an end without a fast', () => {
    const running = reducer(initialState, { type: 'start', at: start })
    expect(reducer(running, { type: 'start', at: start + HOUR })).toBe(running)
    expect(reducer(initialState, { type: 'end', at: start })).toBe(initialState)
  })
})

describe('plan', () => {
  it('saves the chosen plan and finishes onboarding', () => {
    const state = reducer(initialState, { type: 'setPlan', fast: 18, firstMeal: '13:00' })
    expect(state.onboarded).toBe(true)
    expect(state.plan).toEqual({ fast: 18, eat: 6 })
    expect(state.firstMeal).toBe('13:00')
  })
})
