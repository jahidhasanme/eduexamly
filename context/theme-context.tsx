'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface ThemeContextType {
  isDark: boolean
  toggleTheme: () => void
}

const defaultTheme: ThemeContextType = {
  isDark: true,
  toggleTheme: () => {},
}

const ThemeContext = createContext<ThemeContextType>(defaultTheme)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    // Check localStorage and system preference
    const storedTheme = localStorage.getItem('theme_preference')
    let dark = true // Default to dark

    if (storedTheme) {
      dark = storedTheme === 'dark'
    } else {
      // Check system preference
      dark = window.matchMedia('(prefers-color-scheme: dark)').matches
    }

    setIsDark(dark)
    applyTheme(dark)
    setIsMounted(true)
  }, [])

  const applyTheme = (dark: boolean) => {
    if (typeof window !== 'undefined') {
      const html = document.documentElement
      if (dark) {
        html.classList.add('dark')
      } else {
        html.classList.remove('dark')
      }
    }
  }

  const toggleTheme = () => {
    setIsDark((prev) => {
      const newDark = !prev
      localStorage.setItem('theme_preference', newDark ? 'dark' : 'light')
      applyTheme(newDark)
      return newDark
    })
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
