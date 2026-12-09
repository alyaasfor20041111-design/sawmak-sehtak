import { createContext, useContext, useEffect, useReducer } from 'react'
import { loadState, reducer, saveState } from './fasting'

const FastingContext = createContext(null)

export function FastingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  useEffect(() => saveState(state), [state])

  return <FastingContext value={{ state, dispatch }}>{children}</FastingContext>
}

export const useFasting = () => useContext(FastingContext)
