import React from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { getWeatherIcon } from '../utils/weatherTheme'
import { formatDateShort } from '../utils/formatDate'
import { DropletIcon } from './Icons'

const ForecastDaily = ({ forecast, language = 'en', unit = 'metric' }) => {
  const theme = useTheme()
  
  if (!forecast || !forecast.list) return null

  const texts = {
    en: {
      title: '7-Day Forecast',
      temperature: 'Temperature',
      high: 'High',
      low: 'Low'
    },
    id: {
      title: 'Prakiraan 7 Hari',
      temperature: 'Suhu',
      high: 'Tinggi',
      low: 'Rendah'
    }
  }

  const t = texts[language]
  const tempUnit = unit === 'metric' ? '°C' : '°F'

  // Group forecast by day and get daily min/max
  const dailyData = groupForecastByDay(forecast.list)

  return (
    <div className={`rounded-2xl p-6 card-shadow animate-slide-up ${theme.colors.glass}`}>
      <h3 className={`text-xl font-semibold mb-6 ${theme.colors.text.primary}`}>{t.title}</h3>
      
      {/* Temperature Chart - Simple Visual */}
      <div className={`mb-6 p-4 rounded-xl ${theme.colors.card.primary}`}>
        <div className="flex justify-between items-end h-32 space-x-2">
          {dailyData.slice(0, 7).map((day, index) => {
            const maxTemp = Math.round(day.maxTemp)
            const minTemp = Math.round(day.minTemp)
            const height = Math.max(30, Math.min(80, (maxTemp - 10) * 2)) // Better height calculation
            
            return (
              <div key={day.dt} className="flex-1 flex flex-col items-center">
                <div className={`text-xs mb-2 font-medium ${theme.colors.text.primary}`}>{maxTemp}{tempUnit}</div>
                <div 
                  className={`w-full rounded-t transition-all duration-300 ${theme.isDarkMode ? 'bg-gradient-to-t from-gray-400 to-gray-200' : 'bg-gradient-to-t from-gray-600 to-gray-400'}`}
                  style={{ height: `${height}px` }}
                ></div>
                <div className={`text-xs mt-2 ${theme.colors.text.muted}`}>{minTemp}{tempUnit}</div>
              </div>
            )
          })}
        </div>
        <div className={`flex justify-between mt-4 pt-2 border-t ${theme.isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
          {dailyData.slice(0, 7).map((day) => (
            <div key={day.dt} className="flex-1 text-center">
              <span className={`text-xs ${theme.colors.text.muted}`}>
                {formatDateShort(day.dt, language).split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Daily Forecast List */}
      <div className="space-y-3">
        {dailyData.slice(0, 7).map((day, index) => (
          <DailyItem
            key={day.dt}
            data={day}
            isToday={index === 0}
            language={language}
            tempUnit={tempUnit}
            theme={theme}
          />
        ))}
      </div>
    </div>
  )
}

const DailyItem = ({ data, isToday, language, tempUnit, theme }) => {
  const texts = {
    en: { today: 'Today' },
    id: { today: 'Hari ini' }
  }

  const dayLabel = isToday ? texts[language].today : formatDateShort(data.dt, language)
  const pop = Math.round(data.pop * 100)

  return (
    <div className={`flex items-center justify-between p-3 rounded-lg transition-colors duration-200 ${theme.colors.card.primary} ${theme.colors.card.hover}`}>
      {/* Day */}
      <div className="flex-1">
        <p className={`font-medium ${theme.colors.text.primary}`}>{dayLabel}</p>
        <p className={`text-sm capitalize ${theme.colors.text.muted}`}>{data.description}</p>
      </div>
      
      {/* Weather Icon */}
      <div className="flex-shrink-0 mx-4">
        <img
          src={getWeatherIcon(data.icon)}
          alt={data.description}
          className="w-10 h-10"
        />
      </div>
      
      {/* Precipitation */}
      {pop > 0 && (
        <div className="flex items-center space-x-1 mr-4">
          <DropletIcon className={`w-4 h-4 ${theme.colors.icon}`} />
          <span className={`text-sm ${theme.colors.text.accent}`}>{pop}%</span>
        </div>
      )}
      
      {/* Temperature Range */}
      <div className="flex items-center space-x-2 text-right">
        <span className={`font-semibold ${theme.colors.text.primary}`}>
          {Math.round(data.maxTemp)}{tempUnit}
        </span>
        <span className={theme.colors.text.muted}>
          {Math.round(data.minTemp)}{tempUnit}
        </span>
      </div>
    </div>
  )
}

// Helper function to group forecast data by day
const groupForecastByDay = (forecastList) => {
  const dailyMap = new Map()
  
  forecastList.forEach(item => {
    const date = new Date(item.dt * 1000)
    const dayKey = date.toDateString()
    
    if (!dailyMap.has(dayKey)) {
      dailyMap.set(dayKey, {
        dt: item.dt,
        maxTemp: item.main.temp_max,
        minTemp: item.main.temp_min,
        icon: item.weather[0].icon,
        description: item.weather[0].description,
        pop: item.pop,
        temps: [item.main.temp]
      })
    } else {
      const existing = dailyMap.get(dayKey)
      existing.maxTemp = Math.max(existing.maxTemp, item.main.temp_max)
      existing.minTemp = Math.min(existing.minTemp, item.main.temp_min)
      existing.pop = Math.max(existing.pop, item.pop)
      existing.temps.push(item.main.temp)
      
      // Use the most common weather condition for the day
      if (item.dt > existing.dt) {
        existing.icon = item.weather[0].icon
        existing.description = item.weather[0].description
      }
    }
  })
  
  return Array.from(dailyMap.values()).slice(0, 7)
}

export default ForecastDaily