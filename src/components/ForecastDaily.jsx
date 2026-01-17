import React from 'react'
import { getWeatherIcon } from '../utils/weatherTheme'
import { formatDateShort } from '../utils/formatDate'
import { DropletIcon } from './Icons'

const ForecastDaily = ({ forecast, language = 'en', unit = 'metric' }) => {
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
    <div className="glass-effect rounded-2xl p-6 card-shadow animate-slide-up">
      <h3 className="text-xl font-semibold text-white mb-6">{t.title}</h3>
      
      {/* Temperature Chart - Simple Visual */}
      <div className="mb-6 p-4 bg-white/5 rounded-xl">
        <div className="flex justify-between items-end h-32 space-x-2">
          {dailyData.slice(0, 7).map((day, index) => {
            const maxTemp = Math.round(day.maxTemp)
            const minTemp = Math.round(day.minTemp)
            const height = Math.max(30, Math.min(80, (maxTemp - 10) * 2)) // Better height calculation
            
            return (
              <div key={day.dt} className="flex-1 flex flex-col items-center">
                <div className="text-white text-xs mb-2 font-medium">{maxTemp}{tempUnit}</div>
                <div 
                  className="w-full bg-gradient-to-t from-blue-300 to-blue-100 rounded-t transition-all duration-300"
                  style={{ height: `${height}px` }}
                ></div>
                <div className="text-white/60 text-xs mt-2">{minTemp}{tempUnit}</div>
              </div>
            )
          })}
        </div>
        <div className="flex justify-between mt-4 pt-2 border-t border-white/10">
          {dailyData.slice(0, 7).map((day) => (
            <div key={day.dt} className="flex-1 text-center">
              <span className="text-white/60 text-xs">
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
          />
        ))}
      </div>
    </div>
  )
}

const DailyItem = ({ data, isToday, language, tempUnit }) => {
  const texts = {
    en: { today: 'Today' },
    id: { today: 'Hari ini' }
  }

  const dayLabel = isToday ? texts[language].today : formatDateShort(data.dt, language)
  const pop = Math.round(data.pop * 100)

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200">
      {/* Day */}
      <div className="flex-1">
        <p className="text-white font-medium">{dayLabel}</p>
        <p className="text-white/60 text-sm capitalize">{data.description}</p>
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
          <DropletIcon className="w-4 h-4 text-blue-300" />
          <span className="text-blue-300 text-sm">{pop}%</span>
        </div>
      )}
      
      {/* Temperature Range */}
      <div className="flex items-center space-x-2 text-right">
        <span className="text-white font-semibold">
          {Math.round(data.maxTemp)}{tempUnit}
        </span>
        <span className="text-white/60">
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