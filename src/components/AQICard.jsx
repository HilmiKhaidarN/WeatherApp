import React from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { getAQILevel } from '../utils/weatherTheme'

const AQICard = ({ airQuality, language = 'en' }) => {
  const theme = useTheme()
  
  if (!airQuality || !airQuality.list || airQuality.list.length === 0) {
    return null
  }

  const texts = {
    en: {
      title: 'Air Quality Index',
      components: 'Air Components',
      co: 'Carbon Monoxide',
      no: 'Nitrogen Monoxide', 
      no2: 'Nitrogen Dioxide',
      o3: 'Ozone',
      so2: 'Sulfur Dioxide',
      pm2_5: 'PM2.5',
      pm10: 'PM10',
      nh3: 'Ammonia'
    },
    id: {
      title: 'Indeks Kualitas Udara',
      components: 'Komponen Udara',
      co: 'Karbon Monoksida',
      no: 'Nitrogen Monoksida',
      no2: 'Nitrogen Dioksida', 
      o3: 'Ozon',
      so2: 'Sulfur Dioksida',
      pm2_5: 'PM2.5',
      pm10: 'PM10',
      nh3: 'Amonia'
    }
  }

  const t = texts[language]
  const data = airQuality.list[0]
  const aqi = data.main.aqi
  const components = data.components
  const aqiInfo = getAQILevel(aqi, language)

  // Component thresholds for visual indicators (WHO guidelines)
  const getComponentLevel = (component, value) => {
    const thresholds = {
      pm2_5: [12, 35, 55, 150],
      pm10: [20, 50, 100, 200],
      o3: [100, 160, 240, 380],
      no2: [40, 70, 150, 200],
      so2: [20, 80, 250, 350],
      co: [4000, 14000, 17000, 34000]
    }

    const limits = thresholds[component]
    if (!limits) return 'good'

    if (value <= limits[0]) return 'good'
    if (value <= limits[1]) return 'moderate'
    if (value <= limits[2]) return 'unhealthy'
    return 'hazardous'
  }

  const getLevelColor = (level) => {
    const colors = {
      good: 'text-green-400',
      moderate: 'text-yellow-400',
      unhealthy: 'text-orange-400',
      hazardous: 'text-red-400'
    }
    return colors[level] || 'text-gray-400'
  }

  const componentsList = [
    { key: 'co', label: t.co, value: components.co, unit: 'μg/m³' },
    { key: 'no2', label: t.no2, value: components.no2, unit: 'μg/m³' },
    { key: 'o3', label: t.o3, value: components.o3, unit: 'μg/m³' },
    { key: 'so2', label: t.so2, value: components.so2, unit: 'μg/m³' },
    { key: 'pm2_5', label: t.pm2_5, value: components.pm2_5, unit: 'μg/m³' },
    { key: 'pm10', label: t.pm10, value: components.pm10, unit: 'μg/m³' }
  ]

  return (
    <div className={`rounded-2xl p-6 card-shadow animate-slide-up ${theme.colors.glass}`}>
      <h3 className={`text-xl font-semibold mb-4 ${theme.colors.text.primary}`}>{t.title}</h3>
      
      {/* AQI Level */}
      <div className="text-center mb-6">
        <div className={`inline-flex items-center px-4 py-2 rounded-full ${aqiInfo.bg} mb-2`}>
          <div className="w-3 h-3 rounded-full bg-current mr-2"></div>
          <span className={`font-semibold ${aqiInfo.color}`}>
            {aqiInfo.label}
          </span>
        </div>
        <p className={`text-sm ${theme.colors.text.muted}`}>AQI: {aqi}</p>
      </div>

      {/* AQI Scale */}
      <div className="mb-6">
        <div className={`flex justify-between text-xs mb-2 ${theme.colors.text.muted}`}>
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>5</span>
        </div>
        <div className="h-2 rounded-full bg-gradient-to-r from-green-400 via-yellow-400 via-orange-400 via-red-400 to-purple-400 relative">
          <div 
            className={`absolute top-0 w-3 h-3 rounded-full border-2 transform -translate-y-0.5 ${theme.isDarkMode ? 'bg-white border-gray-800' : 'bg-black border-gray-200'}`}
            style={{ left: `${((aqi - 1) / 4) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Air Components */}
      <div>
        <h4 className={`text-lg font-medium mb-3 ${theme.colors.text.primary}`}>{t.components}</h4>
        <div className="grid grid-cols-2 gap-3">
          {componentsList.map(component => {
            const level = getComponentLevel(component.key, component.value)
            const colorClass = getLevelColor(level)
            
            return (
              <div key={component.key} className={`p-3 rounded-lg ${theme.colors.card.primary}`}>
                <div className="flex justify-between items-center">
                  <span className={`text-sm ${theme.colors.text.secondary}`}>{component.label}</span>
                  <div className={`w-2 h-2 rounded-full ${colorClass.replace('text-', 'bg-')}`}></div>
                </div>
                <p className={`font-semibold ${colorClass} text-sm`}>
                  {component.value.toFixed(1)} {component.unit}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Health Recommendation */}
      <div className={`mt-4 p-3 rounded-lg ${theme.colors.card.primary}`}>
        <p className={`text-sm ${theme.colors.text.secondary}`}>
          {getHealthRecommendation(aqi, language)}
        </p>
      </div>
    </div>
  )
}

const getHealthRecommendation = (aqi, language) => {
  const recommendations = {
    en: {
      1: "Air quality is good. Perfect for outdoor activities.",
      2: "Air quality is acceptable. Sensitive individuals should consider limiting outdoor activities.",
      3: "Air quality is moderate. Sensitive groups should reduce outdoor activities.",
      4: "Air quality is poor. Everyone should limit outdoor activities.",
      5: "Air quality is very poor. Avoid outdoor activities."
    },
    id: {
      1: "Kualitas udara baik. Sempurna untuk aktivitas luar ruangan.",
      2: "Kualitas udara dapat diterima. Individu sensitif sebaiknya membatasi aktivitas luar ruangan.",
      3: "Kualitas udara sedang. Kelompok sensitif sebaiknya mengurangi aktivitas luar ruangan.",
      4: "Kualitas udara buruk. Semua orang sebaiknya membatasi aktivitas luar ruangan.",
      5: "Kualitas udara sangat buruk. Hindari aktivitas luar ruangan."
    }
  }

  return recommendations[language][aqi] || recommendations[language][1]
}

export default AQICard