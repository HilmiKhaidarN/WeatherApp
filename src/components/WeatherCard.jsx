import React from 'react'
import { getWeatherIcon, getWindDirection } from '../utils/weatherTheme'
import { formatTime, isDay } from '../utils/formatDate'
import { HumidityIcon, WindIcon, PressureIcon, VisibilityIcon, SunriseIcon, SunsetIcon } from './Icons'

const WeatherCard = ({ weather, language = 'en', unit = 'metric' }) => {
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
    <div className="glass-effect rounded-2xl p-6 card-shadow animate-fade-in">
      {/* Main Weather Info */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <img
            src={getWeatherIcon(weather.weather[0].icon)}
            alt={weather.weather[0].description}
            className="w-20 h-20"
          />
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-2">
          {Math.round(weather.main.temp)}{tempUnit}
        </h2>
        
        <p className="text-white/80 text-lg capitalize mb-2">
          {weather.weather[0].description}
        </p>
        
        <p className="text-white/60 text-sm">
          {t.feelsLike} {Math.round(weather.main.feels_like)}{tempUnit}
        </p>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <WeatherDetail
          icon={<HumidityIcon className="w-5 h-5 text-blue-300" />}
          label={t.humidity}
          value={`${weather.main.humidity}%`}
        />
        <WeatherDetail
          icon={<WindIcon className="w-5 h-5 text-gray-300" />}
          label={t.windSpeed}
          value={`${weather.wind.speed} ${windUnit} ${getWindDirection(weather.wind.deg)}`}
        />
        <WeatherDetail
          icon={<PressureIcon className="w-5 h-5 text-yellow-300" />}
          label={t.pressure}
          value={`${weather.main.pressure} hPa`}
        />
        <WeatherDetail
          icon={<VisibilityIcon className="w-5 h-5 text-purple-300" />}
          label={t.visibility}
          value={`${visibility} ${visibilityUnit}`}
        />
      </div>

      {/* Sun Times */}
      <div className="flex justify-between items-center pt-4 border-t border-white/20">
        <div className="flex items-center space-x-2">
          <SunriseIcon className="w-6 h-6 text-orange-300" />
          <div>
            <p className="text-white/60 text-xs">{t.sunrise}</p>
            <p className="text-white text-sm font-medium">
              {formatTime(weather.sys.sunrise, weather.timezone, language)}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <SunsetIcon className="w-6 h-6 text-orange-400" />
          <div>
            <p className="text-white/60 text-xs">{t.sunset}</p>
            <p className="text-white text-sm font-medium">
              {formatTime(weather.sys.sunset, weather.timezone, language)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const WeatherDetail = ({ icon, label, value }) => {
  return (
    <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5">
      {icon}
      <div>
        <p className="text-white/60 text-xs">{label}</p>
        <p className="text-white text-sm font-medium">{value}</p>
      </div>
    </div>
  )
}

export default WeatherCard