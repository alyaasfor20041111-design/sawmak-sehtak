import { HOUR } from './time'

export function getStatus({ plan, active, history }, now) {
  const goal = plan.fast * HOUR

  if (active) {
    const elapsed = now - active.start
    return {
      mode: 'fast',
      start: active.start,
      end: active.start + goal,
      elapsed,
      goal,
      progress: Math.min(elapsed / goal, 1),
      remaining: goal - elapsed,
    }
  }

  const last = history.at(-1)
  if (!last) return { mode: 'idle', goal }

  const window = plan.eat * HOUR
  const end = last.end + window
  return {
    mode: 'eat',
    start: last.end,
    end,
    goal,
    last,
    progress: Math.min((now - last.end) / window, 1),
    remaining: end - now,
  }
}

export const fastDuration = (fast) => fast.end - fast.start

export const isComplete = (fast) => fastDuration(fast) >= fast.goal * HOUR
