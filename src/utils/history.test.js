import { describe, expect, it } from 'vitest'
import { HOUR } from './time'
import { dayStatus, monthGrid, validateFast, validateStart, weekDays } from './history'
import { initialState, reducer } from '../store/fasting'

const at = (d, h, m = 0) => new Date(2026, 11, d, h, m).getTime()
const now = at(9, 6, 24)
const history = [
  { id: 'a', start: at(7, 20), end: at(8, 12, 10), goal: 16 },
  { id: 'b', start: at(5, 20, 30), end: at(6, 10, 10), goal: 16 },
]

describe('history', () => {
  it('starts the week on Saturday', () => {
    const days = weekDays(now).map((d) => new Date(d).getDate())
    expect(days).toEqual([5, 6, 7, 8, 9, 10, 11])
  })

  it('marks each day by its fasts', () => {
    expect(dayStatus(at(8, 0), history, now)).toBe('done')
    expect(dayStatus(at(6, 0), history, now)).toBe('short')
    expect(dayStatus(at(9, 0), history, now)).toBe('today')
    expect(dayStatus(at(7, 0), history, now)).toBe('empty')
    expect(dayStatus(at(10, 0), history, now)).toBe('future')
  })

  it('pads the month grid to start on Saturday', () => {
    const grid = monthGrid(2026, 11)
    expect(grid.slice(0, 3)).toEqual([null, null, null])
    expect(grid.filter(Boolean)).toHaveLength(31)
  })

  it('rejects invalid fasts', () => {
    expect(validateFast({ start: at(9, 2), end: at(9, 1) }, [], null, now)).toMatch('بعد البداية')
    expect(validateFast({ start: at(9, 2), end: at(9, 8) }, [], null, now)).toMatch('المستقبل')
    expect(validateFast({ start: at(8, 0), end: at(8, 13) }, history, null, now)).toMatch('صيام آخر')
    expect(validateFast({ start: at(3, 20), end: at(4, 12) }, history, { start: at(4, 6) }, now)).toMatch('الجاري')
    expect(validateFast({ start: at(3, 20), end: at(4, 12) }, history, null, now)).toBeNull()
    expect(validateFast({ ...history[0], end: at(8, 13) }, history, null, now)).toBeNull()
  })

  it('adds, edits and deletes fasts in order', () => {
    let state = { ...initialState, history }
    state = reducer(state, { type: 'saveFast', fast: { start: at(3, 20), end: at(4, 12), goal: 16 } })
    expect(state.history[0].start).toBe(at(3, 20))
    state = reducer(state, { type: 'saveFast', fast: { ...history[0], end: at(8, 13) } })
    expect(state.history.find((f) => f.id === 'a').end).toBe(at(8, 13))
    expect(state.history).toHaveLength(3)
    state = reducer(state, { type: 'deleteFast', id: 'b' })
    expect(state.history.map((f) => f.id)).not.toContain('b')
    expect(state.history.at(-1).end - state.history.at(-1).start).toBe(17 * HOUR)
  })

  it('checks a new start time for the running fast', () => {
    expect(validateStart(at(8, 21), history, now)).toBeNull()
    expect(validateStart(at(9, 8), history, now)).toMatch('المستقبل')
    expect(validateStart(at(8, 11), history, now)).toMatch('آخر صيام')
    expect(validateStart(at(1, 11), [], now)).toMatch('ثلاثة أيام')
    const running = reducer({ ...initialState, active: { start: at(8, 22) } }, { type: 'editStart', at: at(8, 21) })
    expect(running.active.start).toBe(at(8, 21))
  })
})
