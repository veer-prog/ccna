'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark' | 'sepia' | 'nature'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('notes-theme') as Theme | null
    if (savedTheme && ['light', 'dark', 'sepia', 'nature'].includes(savedTheme)) {
      setThemeState(savedTheme)
      applyTheme(savedTheme)
    }
  }, [])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem('notes-theme', newTheme)
    applyTheme(newTheme)
  }

  const applyTheme = (selectedTheme: Theme) => {
    const root = document.documentElement
    
    switch (selectedTheme) {
      case 'dark':
        root.style.setProperty('--theme-bg', '#0f172a')
        root.style.setProperty('--theme-card', '#1e293b')
        root.style.setProperty('--theme-border', '#334155')
        root.style.setProperty('--theme-text', '#f1f5f9')
        root.style.setProperty('--theme-muted', '#94a3b8')
        root.style.setProperty('--theme-accent', '#3b82f6')
        break
      case 'sepia':
        root.style.setProperty('--theme-bg', '#fef8f0')
        root.style.setProperty('--theme-card', '#f5ede0')
        root.style.setProperty('--theme-border', '#e8dcc8')
        root.style.setProperty('--theme-text', '#3d2817')
        root.style.setProperty('--theme-muted', '#a89080')
        root.style.setProperty('--theme-accent', '#8b5a3c')
        break
      case 'nature':
        root.style.setProperty('--theme-bg', '#f0fdf4')
        root.style.setProperty('--theme-card', '#e7f5e1')
        root.style.setProperty('--theme-border', '#d1e8c8')
        root.style.setProperty('--theme-text', '#1b4d2f')
        root.style.setProperty('--theme-muted', '#5a8866')
        root.style.setProperty('--theme-accent', '#22863a')
        break
      default: // light
        root.style.setProperty('--theme-bg', '#ffffff')
        root.style.setProperty('--theme-card', '#f8fafc')
        root.style.setProperty('--theme-border', '#e2e8f0')
        root.style.setProperty('--theme-text', '#1e293b')
        root.style.setProperty('--theme-muted', '#64748b')
        root.style.setProperty('--theme-accent', '#0f172a')
    }
  }

  if (!mounted) return <>{children}</>

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
