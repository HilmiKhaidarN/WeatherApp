import React, { useState } from 'react'
import Home from './pages/Home'
import { ThemeProvider } from './contexts/ThemeContext'
import { getWeatherTheme } from './utils/weatherTheme'

function App() {
  const [weatherCondition, setWeatherCondition] = useState('clear-day')
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('weather-app-language') || 'en'
  })
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('weather-app-unit') || 'metric'
  })

  const updateWeatherCondition = (condition, isDay) => {
    try {
      setWeatherCondition(condition)
      setIsInitialLoad(false)
    } catch (error) {
      console.error('Error updating weather condition:', error)
      setWeatherCondition('clear-day')
      setIsInitialLoad(false)
    }
  }

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'id' : 'en'
    setLanguage(newLanguage)
    localStorage.setItem('weather-app-language', newLanguage)
  }

  const toggleUnit = () => {
    const newUnit = unit === 'metric' ? 'imperial' : 'metric'
    setUnit(newUnit)
    localStorage.setItem('weather-app-unit', newUnit)
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen theme-transition">
        <Home 
          onWeatherChange={updateWeatherCondition}
          language={language}
          unit={unit}
          onLanguageToggle={toggleLanguage}
          onUnitToggle={toggleUnit}
          isInitialLoad={isInitialLoad}
          weatherCondition={weatherCondition}
        />
      </div>
    </ThemeProvider>
  )
}

export default App