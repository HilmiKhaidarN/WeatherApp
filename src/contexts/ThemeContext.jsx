import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('weather-app-theme')
    return saved ? JSON.parse(saved) : true // Default to dark mode
  })

  useEffect(() => {
    localStorage.setItem('weather-app-theme', JSON.stringify(isDarkMode))
    
    // Update document class for global styling
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.add('light')
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev)
  }

  const theme = {
    isDarkMode,
    toggleTheme,
    colors: {
      // Background gradients
      background: isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-black'
        : 'bg-gradient-to-br from-gray-100 via-white to-gray-200',
      
      // Glass effect
      glass: isDarkMode
        ? 'backdrop-blur-md bg-white/5 border border-white/10'
        : 'backdrop-blur-md bg-black/5 border border-black/10',
      
      // Text colors
      text: {
        primary: isDarkMode ? 'text-white' : 'text-gray-900',
        secondary: isDarkMode ? 'text-white/80' : 'text-gray-700',
        muted: isDarkMode ? 'text-white/60' : 'text-gray-500',
        accent: isDarkMode ? 'text-gray-300' : 'text-gray-600'
      },
      
      // Button styles
      button: {
        primary: isDarkMode
          ? 'bg-gray-700 hover:bg-gray-600 text-white border border-gray-600'
          : 'bg-gray-200 hover:bg-gray-300 text-gray-900 border border-gray-300',
        secondary: isDarkMode
          ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
          : 'bg-black/10 hover:bg-black/20 text-gray-900 border border-black/20',
        active: isDarkMode
          ? 'bg-white/20 text-white border border-white/30'
          : 'bg-black/20 text-gray-900 border border-black/30'
      },
      
      // Card backgrounds
      card: {
        primary: isDarkMode ? 'bg-white/5' : 'bg-black/5',
        secondary: isDarkMode ? 'bg-white/10' : 'bg-black/10',
        hover: isDarkMode ? 'hover:bg-white/10' : 'hover:bg-black/10'
      },
      
      // Icon colors
      icon: isDarkMode ? 'text-gray-300' : 'text-gray-600'
    }
  }

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  )
}