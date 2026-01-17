import React from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { getWeatherIcon } from '../utils/weatherTheme'
import { formatHour, getRelativeTime } from '../utils/formatDate'
import { DropletIcon } from './Icons'

const ForecastHourly = ({ forecast, language = 'en', unit = 'metric' }) => {
  const theme = useTheme()
  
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
    <div className={`rounded-2xl p-6 card-shadow animate-slide-up ${theme.colors.glass}`}>
      <h3 className={`text-xl font-semibold mb-4 ${theme.colors.text.primary}`}>{t.title}</h3>
      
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
            theme={theme}
          />
        ))}
      </div>
    </div>
  )
}

const HourlyItem = ({ data, isFirst, language, unit, tempUnit, nowText, theme }) => {
  const time = isFirst ? nowText : formatHour(data.dt, language)
  const temp = Math.round(data.main.temp)
  const icon = data.weather[0].icon
  const description = data.weather[0].description
  const pop = Math.round(data.pop * 100) // Probability of precipitation

  return (
    <div className="flex-shrink-0 w-20 text-center">
      <div className={`p-3 rounded-xl transition-colors duration-200 ${theme.colors.card.primary} ${theme.colors.card.hover}`}>
        {/* Time */}
        <p className={`text-sm font-medium mb-2 ${theme.colors.text.secondary}`}>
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
        <p className={`text-lg font-bold mb-1 ${theme.colors.text.primary}`}>
          {temp}{tempUnit}
        </p>
        
        {/* Precipitation Probability */}
        {pop > 0 && (
          <div className="flex items-center justify-center space-x-1">
            <DropletIcon className={`w-3 h-3 ${theme.colors.icon}`} />
            <span className={`text-xs ${theme.colors.text.accent}`}>{pop}%</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ForecastHourly