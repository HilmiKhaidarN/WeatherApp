import React, { useState, useEffect } from 'react'
import { useWeather } from '../hooks/useWeather'
import { useTheme } from '../contexts/ThemeContext'
import SearchBar from '../components/SearchBar'
import WeatherCard from '../components/WeatherCard'
import ForecastHourly from '../components/ForecastHourly'
import ForecastDaily from '../components/ForecastDaily'
import AQICard from '../components/AQICard'
import WeatherRadar from '../components/WeatherRadar'
import AnalyticsDashboard from '../components/AnalyticsDashboard'
import Loader, { SkeletonCard, SkeletonForecast } from '../components/Loader'
import { LocationIcon, HeartIcon, LanguageIcon, TemperatureIcon, SunIcon, MoonIcon } from '../components/Icons'
import { isDay } from '../utils/formatDate'

const Home = ({ onWeatherChange, language, unit, onLanguageToggle, onUnitToggle, isInitialLoad, weatherCondition }) => {
  const theme = useTheme()
  const {
    currentWeather,
    forecast,
    airQuality,
    location,
    loading,
    error,
    fetchWeatherByLocation,
    fetchWeatherByCity,
    searchCities
  } = useWeather(language, unit)

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('weather-app-favorites')
    return saved ? JSON.parse(saved) : []
  })
  const [activeTab, setActiveTab] = useState('overview') // overview, radar, analytics

  const texts = {
    en: {
      title: 'Weather App',
      currentLocation: 'Current Location',
      favorites: 'Favorites',
      addToFavorites: 'Add to Favorites',
      removeFromFavorites: 'Remove from Favorites',
      refresh: 'Refresh',
      error: 'Error',
      retry: 'Retry',
      noData: 'No weather data available',
      locationError: 'Unable to get location',
      settings: 'Settings',
      language: 'Language',
      units: 'Units',
      celsius: 'Celsius',
      fahrenheit: 'Fahrenheit',
      overview: 'Overview',
      radar: 'Weather Radar',
      analytics: 'Analytics',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode'
    },
    id: {
      title: 'Aplikasi Cuaca',
      currentLocation: 'Lokasi Saat Ini',
      favorites: 'Favorit',
      addToFavorites: 'Tambah ke Favorit',
      removeFromFavorites: 'Hapus dari Favorit',
      refresh: 'Refresh',
      error: 'Error',
      retry: 'Coba Lagi',
      noData: 'Data cuaca tidak tersedia',
      locationError: 'Tidak dapat mendapatkan lokasi',
      settings: 'Pengaturan',
      language: 'Bahasa',
      units: 'Satuan',
      celsius: 'Celsius',
      fahrenheit: 'Fahrenheit',
      overview: 'Ringkasan',
      radar: 'Radar Cuaca',
      analytics: 'Analitik',
      lightMode: 'Mode Terang',
      darkMode: 'Mode Gelap'
    }
  }

  const t = texts[language]

  // Update weather condition when weather changes
  useEffect(() => {
    if (currentWeather && onWeatherChange) {
      const isDayTime = isDay(
        Math.floor(Date.now() / 1000),
        currentWeather.sys.sunrise,
        currentWeather.sys.sunset
      )
      onWeatherChange(currentWeather.weather[0].main, isDayTime)
    }
  }, [currentWeather, onWeatherChange])

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('weather-app-favorites', JSON.stringify(favorites))
  }, [favorites])

  const handleCitySearch = (cityName) => {
    fetchWeatherByCity(cityName)
  }

  const handleCitySelect = (city) => {
    fetchWeatherByCity(city.name)
  }

  const addToFavorites = () => {
    if (location && !favorites.find(fav => fav.name === location.name)) {
      setFavorites(prev => [...prev, location])
    }
  }

  const removeFromFavorites = (cityName) => {
    setFavorites(prev => prev.filter(fav => fav.name !== cityName))
  }

  const loadFavoriteCity = (favorite) => {
    fetchWeatherByCity(favorite.name)
  }

  const isFavorite = location && favorites.find(fav => fav.name === location.name)

  if (error) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 ${theme.colors.background}`}>
        <div className={`rounded-2xl p-8 text-center max-w-md w-full ${theme.colors.glass}`}>
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className={`text-2xl font-bold mb-4 ${theme.colors.text.primary}`}>{t.error}</h2>
          <p className={`mb-6 ${theme.colors.text.secondary}`}>{error}</p>
          <button
            onClick={fetchWeatherByLocation}
            className={`w-full px-4 py-2 rounded-lg transition-colors duration-200 ${theme.colors.button.primary}`}
          >
            {t.retry}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen p-4 ${theme.colors.background}`}>
      {/* Loading Overlay - hanya muncul saat initial load */}
      {isInitialLoad && loading && (
        <div className="loading-overlay flex items-center justify-center">
          <div className="text-center">
            <div className={`w-12 h-12 border-4 border-current/30 border-t-current rounded-full animate-spin mx-auto mb-4 ${theme.colors.text.primary}`}></div>
            <p className={`text-lg ${theme.colors.text.secondary}`}>
              {language === 'en' ? 'Loading weather data...' : 'Memuat data cuaca...'}
            </p>
          </div>
        </div>
      )}
      
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className={`text-4xl font-bold mb-4 ${theme.colors.text.primary}`}>{t.title}</h1>
          
          {/* Search Bar */}
          <div className="flex justify-center mb-6">
            <SearchBar
              onSearch={handleCitySearch}
              onCitySelect={handleCitySelect}
              searchCities={searchCities}
              language={language}
            />
          </div>

          {/* Controls */}
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <button
              onClick={fetchWeatherByLocation}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${theme.colors.button.secondary}`}
              disabled={loading}
            >
              <LocationIcon className="w-4 h-4" />
              <span>{t.currentLocation}</span>
            </button>

            {location && (
              <button
                onClick={isFavorite ? () => removeFromFavorites(location.name) : addToFavorites}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
                  isFavorite 
                    ? 'bg-red-500 hover:bg-red-600 text-white border border-red-500' 
                    : theme.colors.button.secondary
                }`}
              >
                <HeartIcon className="w-4 h-4" filled={isFavorite} />
                <span>{isFavorite ? t.removeFromFavorites : t.addToFavorites}</span>
              </button>
            )}

            <button
              onClick={onLanguageToggle}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${theme.colors.button.secondary}`}
            >
              <LanguageIcon className="w-4 h-4" />
              <span>{language === 'en' ? 'ID' : 'EN'}</span>
            </button>

            <button
              onClick={onUnitToggle}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${theme.colors.button.secondary}`}
            >
              <TemperatureIcon className="w-4 h-4" />
              <span>{unit === 'metric' ? '°F' : '°C'}</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={theme.toggleTheme}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${theme.colors.button.secondary}`}
              title={theme.isDarkMode ? t.lightMode : t.darkMode}
            >
              {theme.isDarkMode ? (
                <SunIcon className="w-4 h-4" />
              ) : (
                <MoonIcon className="w-4 h-4" />
              )}
              <span>{theme.isDarkMode ? t.lightMode : t.darkMode}</span>
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-6">
            <div className={`rounded-xl p-1 flex space-x-1 ${theme.colors.glass}`}>
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === 'overview'
                    ? `${theme.colors.button.active} font-medium`
                    : `${theme.colors.text.muted} hover:${theme.colors.text.primary} hover:${theme.colors.card.hover}`
                }`}
              >
                {t.overview}
              </button>
              <button
                onClick={() => setActiveTab('radar')}
                className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === 'radar'
                    ? `${theme.colors.button.active} font-medium`
                    : `${theme.colors.text.muted} hover:${theme.colors.text.primary} hover:${theme.colors.card.hover}`
                }`}
              >
                {t.radar}
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === 'analytics'
                    ? `${theme.colors.button.active} font-medium`
                    : `${theme.colors.text.muted} hover:${theme.colors.text.primary} hover:${theme.colors.card.hover}`
                }`}
              >
                {t.analytics}
              </button>
            </div>
          </div>

          {/* Favorites */}
          {favorites.length > 0 && (
            <div className={`rounded-xl p-4 mb-6 ${theme.colors.glass}`}>
              <h3 className={`font-medium mb-3 ${theme.colors.text.primary}`}>{t.favorites}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {favorites.map(favorite => (
                  <button
                    key={favorite.name}
                    onClick={() => loadFavoriteCity(favorite)}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors duration-200 ${theme.colors.card.primary} ${theme.colors.card.hover} ${theme.colors.text.primary}`}
                  >
                    {favorite.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <SkeletonCard />
            </div>
            <div className="lg:col-span-2 space-y-6">
              <SkeletonForecast />
              <SkeletonForecast />
            </div>
          </div>
        )}

        {/* Weather Content */}
        {!loading && currentWeather && (
          <>
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Current Weather & AQI */}
                <div className="lg:col-span-1 space-y-6">
                  <WeatherCard
                    weather={currentWeather}
                    language={language}
                    unit={unit}
                  />
                  
                  {airQuality && (
                    <AQICard
                      airQuality={airQuality}
                      language={language}
                    />
                  )}
                </div>

                {/* Right Column - Forecasts */}
                <div className="lg:col-span-2 space-y-6">
                  {forecast && (
                    <>
                      <ForecastHourly
                        forecast={forecast}
                        language={language}
                        unit={unit}
                      />
                      
                      <ForecastDaily
                        forecast={forecast}
                        language={language}
                        unit={unit}
                      />
                    </>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'radar' && (
              <div className="max-w-4xl mx-auto">
                <WeatherRadar
                  location={location}
                  language={language}
                />
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="max-w-7xl mx-auto">
                <AnalyticsDashboard
                  currentWeather={currentWeather}
                  forecast={forecast}
                  location={location}
                  language={language}
                  unit={unit}
                />
              </div>
            )}
          </>
        )}

        {/* Footer */}
        <footer className={`text-center mt-12 text-sm ${theme.colors.text.muted}`}>
          <p>Weather data provided by OpenWeatherMap</p>
          <p className="mt-2">© 2026 Weather App. Hilmi Khaidar N</p>
        </footer>
      </div>
    </div>
  )
}

export default Home