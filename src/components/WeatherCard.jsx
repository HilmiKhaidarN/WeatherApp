import React from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { getWeatherIcon, getWindDirection } from '../utils/weatherTheme'
import { formatTime, isDay } from '../utils/formatDate'
import { HumidityIcon, WindIcon, PressureIcon, VisibilityIcon, SunriseIcon, SunsetIcon } from './Icons'

const WeatherCard = ({ weather, language = 'en', unit = 'metric' }) => {
  const theme = useTheme()
  
  if (!weather) return null

  const texts = {
    en: {
      feelsLike: 'Feels like',
      humidity: 'Humidity',
      windSpeed: 'Wind Speed',
      pressure: 'Pressure',
      visibility: 'Visibility',
      sunrise: 'Sunrise',
      sunset: 'Sunset',
      cloudiness: 'Cloudiness'
    },
    id: {
      feelsLike: 'Terasa seperti',
      humidity: 'Kelembaban',
      windSpeed: 'Kecepatan Angin',
      pressure: 'Tekanan',
      visibility: 'Jarak Pandang',
      sunrise: 'Matahari Terbit',
      sunset: 'Matahari Terbenam',
      cloudiness: 'Awan'
    }
  }

  const t = texts[language]
  const tempUnit = unit === 'metric' ? '°C' : '°F'
  const windUnit = unit === 'metric' ? 'm/s' : 'mph'
  const visibilityUnit = unit === 'metric' ? 'km' : 'mi'
  
  const isDayTime = isDay(
    Math.floor(Date.now() / 1000),
    weather.sys.sunrise,
    weather.sys.sunset
  )

  const visibility = unit === 'metric' 
    ? (weather.visibility / 1000).toFixed(1)
    : (weather.visibility * 0.000621371).toFixed(1)

  return (
    <div className={`rounded-2xl p-6 card-shadow animate-fade-in ${theme.colors.glass}`}>
      {/* Main Weather Info */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <img
            src={getWeatherIcon(weather.weather[0].icon)}
            alt={weather.weather[0].description}
            className="w-20 h-20"
          />
        </div>
        
        <h2 className={`text-3xl font-bold mb-2 ${theme.colors.text.primary}`}>
          {Math.round(weather.main.temp)}{tempUnit}
        </h2>
        
        <p className={`text-lg capitalize mb-2 ${theme.colors.text.secondary}`}>
          {weather.weather[0].description}
        </p>
        
        <p className={`text-sm ${theme.colors.text.muted}`}>
          {t.feelsLike} {Math.round(weather.main.feels_like)}{tempUnit}
        </p>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <WeatherDetail
          icon={<HumidityIcon className={`w-5 h-5 ${theme.colors.icon}`} />}
          label={t.humidity}
          value={`${weather.main.humidity}%`}
          theme={theme}
        />
        <WeatherDetail
          icon={<WindIcon className={`w-5 h-5 ${theme.colors.icon}`} />}
          label={t.windSpeed}
          value={`${weather.wind.speed} ${windUnit} ${getWindDirection(weather.wind.deg)}`}
          theme={theme}
        />
        <WeatherDetail
          icon={<PressureIcon className={`w-5 h-5 ${theme.colors.icon}`} />}
          label={t.pressure}
          value={`${weather.main.pressure} hPa`}
          theme={theme}
        />
        <WeatherDetail
          icon={<VisibilityIcon className={`w-5 h-5 ${theme.colors.icon}`} />}
          label={t.visibility}
          value={`${visibility} ${visibilityUnit}`}
          theme={theme}
        />
      </div>

      {/* Sun Times */}
      <div className={`flex justify-between items-center pt-4 border-t ${theme.isDarkMode ? 'border-white/20' : 'border-black/20'}`}>
        <div className="flex items-center space-x-2">
          <SunriseIcon className={`w-6 h-6 ${theme.colors.icon}`} />
          <div>
            <p className={`text-xs ${theme.colors.text.muted}`}>{t.sunrise}</p>
            <p className={`text-sm font-medium ${theme.colors.text.primary}`}>
              {formatTime(weather.sys.sunrise, weather.timezone, language)}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <SunsetIcon className={`w-6 h-6 ${theme.colors.icon}`} />
          <div>
            <p className={`text-xs ${theme.colors.text.muted}`}>{t.sunset}</p>
            <p className={`text-sm font-medium ${theme.colors.text.primary}`}>
              {formatTime(weather.sys.sunset, weather.timezone, language)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const WeatherDetail = ({ icon, label, value, theme }) => {
  return (
    <div className={`flex items-center space-x-3 p-3 rounded-lg ${theme.colors.card.primary}`}>
      {icon}
      <div>
        <p className={`text-xs ${theme.colors.text.muted}`}>{label}</p>
        <p className={`text-sm font-medium ${theme.colors.text.primary}`}>{value}</p>
      </div>
    </div>
  )
}

export default WeatherCard