import { describe, expect, it } from 'vitest'
import { HOUR, MINUTE } from './time'
import { upcomingEvents } from './notifications'
import { initialState } from '../store/fasting'

const start = new Date(2026, 11, 8, 20).getTime()
const all = { start: true, end: true, before: true }

describe('notifications', () => {
  it('plans the end and the 30-minute warning of a fast', () => {
    const state = { ...initialState, notifications: all, active: { start } }
    const events = upcomingEvents(state, start + HOUR)
    expect(events.map((e) => e.at)).toEqual([start + 16 * HOUR, start + 16 * HOUR - 30 * MINUTE])
  })

  it('skips reminders that are off or already past', () => {
    const state = { ...initialState, notifications: { ...all, before: false }, active: { start } }
    expect(upcomingEvents(state, start + HOUR)).toHaveLength(1)
    expect(upcomingEvents(state, start + 17 * HOUR)).toHaveLength(0)
  })

  it('reminds when the eating window closes', () => {
    const state = { ...initialState, notifications: all, history: [{ id: 'a', start, end: start + 16 * HOUR, goal: 16 }] }
    const [event] = upcomingEvents(state, start + 17 * HOUR)
    expect(event.at).toBe(start + 24 * HOUR)
    expect(event.title).toBe('حان وقت الصيام')
  })

  it('stays quiet before the first fast', () => {
    expect(upcomingEvents({ ...initialState, notifications: all }, start)).toEqual([])
  })
})
