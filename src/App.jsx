import React, { useState } from 'react'
import Home from './pages/Home'
import { getWeatherTheme } from './utils/weatherTheme'

function App() {
  const [theme, setTheme] = useState('clear-day')
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('weather-app-language') || 'en'
  })
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('weather-app-unit') || 'metric'
  })

  const updateTheme = (weatherCondition, isDay) => {
    try {
      const newTheme = getWeatherTheme(weatherCondition, isDay)
      setTheme(newTheme)
      setIsInitialLoad(false) // Mark as loaded after first theme update
    } catch (error) {
      console.error('Error updating theme:', error)
      setTheme('clear-day')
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

  // Use a more neutral theme during initial load
  const currentTheme = isInitialLoad ? 'clear-day' : theme

  return (
    <div className={`min-h-screen theme-transition ${
      currentTheme === 'clear-day' ? 'bg-gradient-to-br from-blue-400 to-blue-600' :
      currentTheme === 'clear-night' ? 'bg-gradient-to-br from-gray-800 to-gray-900' :
      currentTheme === 'rain' ? 'bg-gradient-to-br from-gray-600 to-gray-800' :
      currentTheme === 'snow' ? 'bg-gradient-to-br from-purple-300 to-purple-500' :
      currentTheme === 'clouds' ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
      currentTheme === 'storm' ? 'bg-gradient-to-br from-gray-800 to-gray-900' :
      'bg-gradient-to-br from-blue-400 to-blue-600'
    }`}>
      <Home 
        onThemeChange={updateTheme}
        language={language}
        unit={unit}
        onLanguageToggle={toggleLanguage}
        onUnitToggle={toggleUnit}
        isInitialLoad={isInitialLoad}
      />
    </div>
  )
}

export default App