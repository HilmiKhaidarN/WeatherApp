export const formatTime = (timestamp, timezone = 0, language = 'en') => {
  const date = new Date((timestamp + timezone) * 1000)
  return date.toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC'
  })
}

export const formatDate = (timestamp, language = 'en') => {
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  })
}

export const formatDateShort = (timestamp, language = 'en') => {
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
}

export const formatHour = (timestamp, language = 'en') => {
  const date = new Date(timestamp * 1000)
  return date.toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const isDay = (timestamp, sunrise, sunset) => {
  return timestamp >= sunrise && timestamp <= sunset
}

export const getRelativeTime = (timestamp, language = 'en') => {
  const now = Date.now() / 1000
  const diff = timestamp - now
  const hours = Math.round(diff / 3600)
  
  if (language === 'id') {
    if (hours === 0) return 'Sekarang'
    if (hours === 1) return '1 jam lagi'
    if (hours > 1) return `${hours} jam lagi`
    return 'Lewat'
  }
  
  if (hours === 0) return 'Now'
  if (hours === 1) return '1 hour'
  if (hours > 1) return `${hours} hours`
  return 'Past'
}