import { useState, useEffect, useCallback } from 'react'
import { 
  getCurrentWeather, 
  getForecast, 
  getAirQuality, 
  getCurrentPosition,
  searchCities 
} from '../api/weatherApi'

export const useWeather = (language = 'en', unit = 'metric') => {
  const [currentWeather, setCurrentWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [airQuality, setAirQuality] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [location, setLocation] = useState(null)

  const fetchWeatherData = useCallback(async (lat, lon, cityName = null) => {
    console.log('Fetching weather data for:', lat, lon, cityName)
    setLoading(true)
    setError(null)
    
    try {
      // Fetch current weather first
      console.log('Step 1: Fetching current weather...')
      const weatherData = await getCurrentWeather(lat, lon, unit, language)
      setCurrentWeather(weatherData)
      console.log('✓ Current weather loaded')

      // Fetch forecast
      console.log('Step 2: Fetching forecast...')
      const forecastData = await getForecast(lat, lon, unit, language)
      setForecast(forecastData)
      console.log('✓ Forecast loaded')

      // Fetch air quality (optional)
      console.log('Step 3: Fetching air quality...')
      const aqData = await getAirQuality(lat, lon)
      setAirQuality(aqData)
      console.log('✓ Air quality loaded')

      setLocation({ lat, lon, name: cityName || weatherData.name })
      console.log('✓ All weather data loaded successfully')
      
    } catch (err) {
      console.error('Weather fetch error:', err)
      setError(err.message || 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }, [language, unit])

  const fetchWeatherByLocation = useCallback(async () => {
    console.log('Attempting to get user location...')
    try {
      const position = await getCurrentPosition()
      console.log('✓ Location obtained, fetching weather...')
      await fetchWeatherData(position.lat, position.lon)
    } catch (err) {
      console.log('Location error, using fallback Jakarta:', err.message)
      // Fallback to Jakarta
      try {
        await fetchWeatherData(-6.2088, 106.8456, 'Jakarta')
      } catch (fallbackErr) {
        console.error('Fallback also failed:', fallbackErr)
        setError('Unable to fetch weather data. Please check your internet connection and API key.')
        setLoading(false)
      }
    }
  }, [fetchWeatherData])

  const fetchWeatherByCity = useCallback(async (cityName) => {
    console.log('Searching for city:', cityName)
    setLoading(true)
    setError(null)
    
    try {
      const cities = await searchCities(cityName, 1)
      if (cities.length === 0) {
        throw new Error(`City "${cityName}" not found`)
      }
      
      const city = cities[0]
      console.log('✓ City found:', city.name, city.lat, city.lon)
      await fetchWeatherData(city.lat, city.lon, city.name)
    } catch (err) {
      console.error('City search error:', err)
      setError(err.message || `Failed to find city "${cityName}"`)
      setLoading(false)
    }
  }, [fetchWeatherData])

  const searchCitiesDebounced = useCallback(async (query) => {
    if (!query || query.trim().length < 2) return []
    
    try {
      return await searchCities(query)
    } catch (err) {
      console.error('City search error:', err)
      return []
    }
  }, [])

  // Initial load
  useEffect(() => {
    console.log('useWeather: Initial load triggered')
    fetchWeatherByLocation()
  }, [fetchWeatherByLocation])

  return {
    currentWeather,
    forecast,
    airQuality,
    location,
    loading,
    error,
    fetchWeatherByLocation,
    fetchWeatherByCity,
    searchCities: searchCitiesDebounced,
    refetch: () => location && fetchWeatherData(location.lat, location.lon, location.name)
  }
}