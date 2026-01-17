import React from 'react'
import { getWeatherIcon } from '../utils/weatherTheme'
import { formatHour, getRelativeTime } from '../utils/formatDate'
import { DropletIcon } from './Icons'

const ForecastHourly = ({ forecast, language = 'en', unit = 'metric' }) => {
  if (!forecast || !forecast.list) return null

  const texts = {
    en: {
      title: '24-Hour Forecast',
      now: 'Now'
    },
    id: {
      title: 'Prakiraan 24 Jam',
      now: 'Sekarang'
    }
  }

  const t = texts[language]
  const tempUnit = unit === 'metric' ? '°C' : '°F'
  
  // Get next 8 forecasts (24 hours, 3-hour intervals)
  const hourlyData = forecast.list.slice(0, 8)

  return (
    <div className="glass-effect rounded-2xl p-6 card-shadow animate-slide-up">
      <h3 className="text-xl font-semibold text-white mb-4">{t.title}</h3>
      
      <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
        {hourlyData.map((item, index) => (
          <HourlyItem
            key={item.dt}
            data={item}
            isFirst={index === 0}
            language={language}
            unit={unit}
            tempUnit={tempUnit}
            nowText={t.now}
          />
        ))}
      </div>
    </div>
  )
}

const HourlyItem = ({ data, isFirst, language, unit, tempUnit, nowText }) => {
  const time = isFirst ? nowText : formatHour(data.dt, language)
  const temp = Math.round(data.main.temp)
  const icon = data.weather[0].icon
  const description = data.weather[0].description
  const pop = Math.round(data.pop * 100) // Probability of precipitation

  return (
    <div className="flex-shrink-0 w-20 text-center">
      <div className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-200">
        {/* Time */}
        <p className="text-white/80 text-sm font-medium mb-2">
          {time}
        </p>
        
        {/* Weather Icon */}
        <div className="flex justify-center mb-2">
          <img
            src={getWeatherIcon(icon)}
            alt={description}
            className="w-10 h-10"
            title={description}
          />
        </div>
        
        {/* Temperature */}
        <p className="text-white text-lg font-bold mb-1">
          {temp}{tempUnit}
        </p>
        
        {/* Precipitation Probability */}
        {pop > 0 && (
          <div className="flex items-center justify-center space-x-1">
            <DropletIcon className="w-3 h-3 text-blue-300" />
            <span className="text-blue-300 text-xs">{pop}%</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ForecastHourly