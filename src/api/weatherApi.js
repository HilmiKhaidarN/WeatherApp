const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'
const GEO_URL = 'https://api.openweathermap.org/geo/1.0'

// Debug: Check if API key is loaded
console.log('API Key loaded:', API_KEY ? 'Yes' : 'No')
console.log('API Key length:', API_KEY?.length || 0)

class WeatherApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'WeatherApiError'
    this.status = status
  }
}

const handleApiResponse = async (response) => {
  console.log('API Response status:', response.status)
  
  if (!response.ok) {
    const errorText = await response.text()
    console.error('API Error response:', errorText)
    
    let errorData = {}
    try {
      errorData = JSON.parse(errorText)
    } catch (e) {
      errorData = { message: errorText }
    }
    
    throw new WeatherApiError(
      errorData.message || `HTTP error! status: ${response.status}`,
      response.status
    )
  }
  return response.json()
}

export const getCurrentWeather = async (lat, lon, units = 'metric', lang = 'en') => {
  try {
    if (!API_KEY) {
      throw new WeatherApiError('API key is missing from environment variables', 401)
    }
    
    const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}&lang=${lang}`
    console.log('Fetching current weather for:', lat, lon)
    
    const response = await fetch(url)
    const data = await handleApiResponse(response)
    console.log('Current weather data received:', data.name)
    return data
  } catch (error) {
    console.error('Error fetching current weather:', error)
    throw error
  }
}

export const getForecast = async (lat, lon, units = 'metric', lang = 'en') => {
  try {
    if (!API_KEY) {
      throw new WeatherApiError('API key is missing from environment variables', 401)
    }
    
    const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}&lang=${lang}`
    console.log('Fetching forecast for:', lat, lon)
    
    const response = await fetch(url)
    const data = await handleApiResponse(response)
    console.log('Forecast data received, items:', data.list?.length || 0)
    return data
  } catch (error) {
    console.error('Error fetching forecast:', error)
    throw error
  }
}

export const getAirQuality = async (lat, lon) => {
  try {
    if (!API_KEY) {
      throw new WeatherApiError('API key is missing from environment variables', 401)
    }
    
    const url = `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    console.log('Fetching air quality for:', lat, lon)
    
    const response = await fetch(url)
    const data = await handleApiResponse(response)
    console.log('Air quality data received')
    return data
  } catch (error) {
    console.error('Error fetching air quality:', error)
    // Air quality is optional, return null if fails
    return null
  }
}

export const searchCities = async (query, limit = 5) => {
  try {
    if (!query || query.trim().length < 2) {
      return []
    }
    
    if (!API_KEY) {
      throw new WeatherApiError('API key is missing from environment variables', 401)
    }
    
    const url = `${GEO_URL}/direct?q=${encodeURIComponent(query.trim())}&limit=${limit}&appid=${API_KEY}`
    console.log('Searching cities for:', query)
    
    const response = await fetch(url)
    const data = await handleApiResponse(response)
    console.log('Cities found:', data.length)
    return data
  } catch (error) {
    console.error('Error searching cities:', error)
    throw error
  }
}

export const getCurrentPosition = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('Location obtained:', position.coords.latitude, position.coords.longitude)
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude
        })
      },
      (error) => {
        console.log('Geolocation error:', error.message)
        let message = 'Unable to retrieve location'
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'Location access denied by user'
            break
          case error.POSITION_UNAVAILABLE:
            message = 'Location information unavailable'
            break
          case error.TIMEOUT:
            message = 'Location request timed out'
            break
        }
        reject(new Error(message))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    )
  })
}