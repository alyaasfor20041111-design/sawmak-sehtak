export const STORAGE_KEY = 'sawmak-sehtak'

export const initialState = {
  onboarded: false,
  plan: { fast: 16, eat: 8 },
  firstMeal: '12:00',
  active: null,
  history: [],
  notifications: { start: true, end: true, before: false },
  notifyAsked: false,
}

export function reducer(state, action) {
  switch (action.type) {
    case 'setPlan':
      return { ...state, onboarded: true, plan: { fast: action.fast, eat: 24 - action.fast }, firstMeal: action.firstMeal }
    case 'start':
      return state.active ? state : { ...state, active: { start: action.at } }
    case 'editStart':
      return state.active ? { ...state, active: { start: action.at } } : state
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
    case 'saveFast': {
      const others = state.history.filter((f) => f.id !== action.fast.id)
      const fast = { ...action.fast, id: action.fast.id ?? String(action.fast.start) }
      return { ...state, history: [...others, fast].sort((a, b) => a.start - b.start) }
    }
    case 'setNotification':
      return { ...state, notifications: { ...state.notifications, [action.key]: action.value } }
    case 'notifyAsked':
      return { ...state, notifyAsked: true }
    case 'reset':
      return initialState
    case 'deleteFast':
      return { ...state, history: state.history.filter((f) => f.id !== action.id) }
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
