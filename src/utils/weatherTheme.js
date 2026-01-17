export const getWeatherTheme = (weatherCondition, isDay = true) => {
  const condition = weatherCondition?.toLowerCase() || 'clear'
  
  // Map weather conditions to themes
  if (condition.includes('clear')) {
    return isDay ? 'clear-day' : 'clear-night'
  }
  
  if (condition.includes('rain') || condition.includes('drizzle')) {
    return 'rain'
  }
  
  if (condition.includes('snow')) {
    return 'snow'
  }
  
  if (condition.includes('cloud')) {
    return 'clouds'
  }
  
  if (condition.includes('thunder') || condition.includes('storm')) {
    return 'storm'
  }
  
  // Default fallback
  return isDay ? 'clear-day' : 'clear-night'
}

export const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
}

export const getAQILevel = (aqi, language = 'en') => {
  const levels = {
    en: {
      1: { label: 'Good', color: 'text-green-500', bg: 'bg-green-100' },
      2: { label: 'Fair', color: 'text-yellow-500', bg: 'bg-yellow-100' },
      3: { label: 'Moderate', color: 'text-orange-500', bg: 'bg-orange-100' },
      4: { label: 'Poor', color: 'text-red-500', bg: 'bg-red-100' },
      5: { label: 'Very Poor', color: 'text-purple-500', bg: 'bg-purple-100' }
    },
    id: {
      1: { label: 'Baik', color: 'text-green-500', bg: 'bg-green-100' },
      2: { label: 'Cukup', color: 'text-yellow-500', bg: 'bg-yellow-100' },
      3: { label: 'Sedang', color: 'text-orange-500', bg: 'bg-orange-100' },
      4: { label: 'Buruk', color: 'text-red-500', bg: 'bg-red-100' },
      5: { label: 'Sangat Buruk', color: 'text-purple-500', bg: 'bg-purple-100' }
    }
  }
  
  return levels[language][aqi] || levels[language][1]
}

export const getWindDirection = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  const index = Math.round(degrees / 22.5) % 16
  return directions[index]
}

export const getUVIndexLevel = (uvi, language = 'en') => {
  const levels = {
    en: {
      low: 'Low',
      moderate: 'Moderate', 
      high: 'High',
      veryHigh: 'Very High',
      extreme: 'Extreme'
    },
    id: {
      low: 'Rendah',
      moderate: 'Sedang',
      high: 'Tinggi', 
      veryHigh: 'Sangat Tinggi',
      extreme: 'Ekstrem'
    }
  }
  
  if (uvi <= 2) return levels[language].low
  if (uvi <= 5) return levels[language].moderate
  if (uvi <= 7) return levels[language].high
  if (uvi <= 10) return levels[language].veryHigh
  return levels[language].extreme
}