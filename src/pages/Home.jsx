import React, { useState, useEffect } from 'react'
import { useWeather } from '../hooks/useWeather'
import SearchBar from '../components/SearchBar'
import WeatherCard from '../components/WeatherCard'
import ForecastHourly from '../components/ForecastHourly'
import ForecastDaily from '../components/ForecastDaily'
import AQICard from '../components/AQICard'
import WeatherRadar from '../components/WeatherRadar'
import AnalyticsDashboard from '../components/AnalyticsDashboard'
import Loader, { SkeletonCard, SkeletonForecast } from '../components/Loader'
import { LocationIcon, HeartIcon, LanguageIcon, TemperatureIcon } from '../components/Icons'
import { isDay } from '../utils/formatDate'

const Home = ({ onThemeChange, language, unit, onLanguageToggle, onUnitToggle, isInitialLoad }) => {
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
      analytics: 'Analytics'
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
      analytics: 'Analitik'
    }
  }

  const t = texts[language]

  // Update theme when weather changes
  useEffect(() => {
    if (currentWeather && onThemeChange) {
      const isDayTime = isDay(
        Math.floor(Date.now() / 1000),
        currentWeather.sys.sunrise,
        currentWeather.sys.sunset
      )
      onThemeChange(currentWeather.weather[0].main, isDayTime)
    }
  }, [currentWeather, onThemeChange])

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
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="glass-effect rounded-2xl p-8 text-center max-w-md w-full">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-white mb-4">{t.error}</h2>
          <p className="text-white/80 mb-6">{error}</p>
          <button
            onClick={fetchWeatherByLocation}
            className="btn-primary w-full"
          >
            {t.retry}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4">
      {/* Loading Overlay - hanya muncul saat initial load */}
      {isInitialLoad && loading && (
        <div className="loading-overlay flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white/80 text-lg">
              {language === 'en' ? 'Loading weather data...' : 'Memuat data cuaca...'}
            </p>
          </div>
        </div>
      )}
      
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">{t.title}</h1>
          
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
              className="btn-secondary flex items-center space-x-2"
              disabled={loading}
            >
              <LocationIcon className="w-4 h-4" />
              <span>{t.currentLocation}</span>
            </button>

            {location && (
              <button
                onClick={isFavorite ? () => removeFromFavorites(location.name) : addToFavorites}
                className={`btn-secondary flex items-center space-x-2 ${
                  isFavorite ? 'bg-red-500 hover:bg-red-600 text-white' : ''
                }`}
              >
                <HeartIcon className="w-4 h-4" filled={isFavorite} />
                <span>{isFavorite ? t.removeFromFavorites : t.addToFavorites}</span>
              </button>
            )}

            <button
              onClick={onLanguageToggle}
              className="btn-secondary flex items-center space-x-2"
            >
              <LanguageIcon className="w-4 h-4" />
              <span>{language === 'en' ? 'ID' : 'EN'}</span>
            </button>

            <button
              onClick={onUnitToggle}
              className="btn-secondary flex items-center space-x-2"
            >
              <TemperatureIcon className="w-4 h-4" />
              <span>{unit === 'metric' ? '°F' : '°C'}</span>
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-6">
            <div className="glass-effect rounded-xl p-1 flex space-x-1">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === 'overview'
                    ? 'bg-white/20 text-white font-medium'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {t.overview}
              </button>
              <button
                onClick={() => setActiveTab('radar')}
                className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === 'radar'
                    ? 'bg-white/20 text-white font-medium'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {t.radar}
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === 'analytics'
                    ? 'bg-white/20 text-white font-medium'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {t.analytics}
              </button>
            </div>
          </div>

          {/* Favorites */}
          {favorites.length > 0 && (
            <div className="glass-effect rounded-xl p-4 mb-6">
              <h3 className="text-white font-medium mb-3">{t.favorites}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {favorites.map(favorite => (
                  <button
                    key={favorite.name}
                    onClick={() => loadFavoriteCity(favorite)}
                    className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-colors duration-200"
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
        <footer className="text-center mt-12 text-white/60 text-sm">
          <p>Weather data provided by OpenWeatherMap</p>
          <p className="mt-2">© 2026 Weather App. Hilmi Khaidar N</p>
        </footer>
      </div>
    </div>
  )
}

export default Home