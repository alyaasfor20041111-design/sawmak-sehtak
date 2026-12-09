export const STORAGE_KEY = 'sawmak-sehtak'

export const initialState = {
  plan: { fast: 16, eat: 8 },
  active: null,
  history: [],
}

export function reducer(state, action) {
  switch (action.type) {
    case 'start':
      return state.active ? state : { ...state, active: { start: action.at } }
    case 'end':
      if (!state.active) return state
      return {
        ...state,
        active: null,
        history: [
          ...state.history,
          { id: String(state.active.start), start: state.active.start, end: action.at, goal: state.plan.fast },
        ],
      }
    default:
      return state
  }
}

export function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return saved ? { ...initialState, ...saved } : initialState
  } catch {
    return initialState
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage may be full or blocked; the app keeps working in memory
  }
}
