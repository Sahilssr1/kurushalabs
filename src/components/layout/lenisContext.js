import { createContext, useContext } from 'react'

export const LenisContext = createContext(null)

/** Returns the active Lenis instance, or null when native scrolling is used. */
export const useLenis = () => useContext(LenisContext)
