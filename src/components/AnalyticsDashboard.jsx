import React, { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
)

const AnalyticsDashboard = ({ currentWeather, forecast, location, language = 'en', unit = 'metric' }) => {
  const theme = useTheme()
  const [timeRange, setTimeRange] = useState('7d') // 7d, 30d, 1y
  const [selectedMetric, setSelectedMetric] = useState('temperature')
  const [historicalData, setHistoricalData] = useState(null)

  const texts = {
    en: {
      title: 'Weather Analytics',
      temperatureTrend: 'Temperature Trend',
      precipitationAnalysis: 'Precipitation Analysis',
      windPatterns: 'Wind Patterns',
      weatherDistribution: 'Weather Distribution',
      climateOverview: 'Climate Overview',
      last7Days: 'Last 7 Days',
      last30Days: 'Last 30 Days',
      lastYear: 'Last Year',
      temperature: 'Temperature',
      humidity: 'Humidity',
      pressure: 'Pressure',
      windSpeed: 'Wind Speed',
      avgTemp: 'Avg Temperature',
      maxTemp: 'Max Temperature',
      minTemp: 'Min Temperature',
      totalRain: 'Total Rainfall',
      rainyDays: 'Rainy Days',
      avgHumidity: 'Avg Humidity',
      avgPressure: 'Avg Pressure',
      insights: 'Weather Insights',
      trends: 'Trends & Patterns'
    },
    id: {
      title: 'Analitik Cuaca',
      temperatureTrend: 'Tren Suhu',
      precipitationAnalysis: 'Analisis Curah Hujan',
      windPatterns: 'Pola Angin',
      weatherDistribution: 'Distribusi Cuaca',
      climateOverview: 'Ringkasan Iklim',
      last7Days: '7 Hari Terakhir',
      last30Days: '30 Hari Terakhir',
      lastYear: 'Tahun Lalu',
      temperature: 'Suhu',
      humidity: 'Kelembaban',
      pressure: 'Tekanan',
      windSpeed: 'Kecepatan Angin',
      avgTemp: 'Suhu Rata-rata',
      maxTemp: 'Suhu Maksimum',
      minTemp: 'Suhu Minimum',
      totalRain: 'Total Curah Hujan',
      rainyDays: 'Hari Hujan',
      avgHumidity: 'Kelembaban Rata-rata',
      avgPressure: 'Tekanan Rata-rata',
      insights: 'Wawasan Cuaca',
      trends: 'Tren & Pola'
    }
  }

  const t = texts[language]
  const tempUnit = unit === 'metric' ? '°C' : '°F'

  // Generate mock historical data (in real app, fetch from API)
  useEffect(() => {
    const generateHistoricalData = () => {
      const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 365
      const data = []
      const now = new Date()
      
      for (let i = days; i >= 0; i--) {
        const date = new Date(now)
        date.setDate(date.getDate() - i)
        
        // Generate realistic weather data based on current weather
        const baseTemp = currentWeather?.main?.temp || 25
        const variation = Math.sin(i * 0.1) * 5 + (Math.random() - 0.5) * 8
        
        data.push({
          date: date.toISOString().split('T')[0],
          temperature: Math.round(baseTemp + variation),
          humidity: Math.round(60 + Math.random() * 30),
          pressure: Math.round(1013 + (Math.random() - 0.5) * 20),
          windSpeed: Math.round(Math.random() * 15),
          precipitation: Math.random() > 0.7 ? Math.round(Math.random() * 20) : 0,
          condition: ['Clear', 'Clouds', 'Rain', 'Partly Cloudy'][Math.floor(Math.random() * 4)]
        })
      }
      
      setHistoricalData(data)
    }

    if (currentWeather) {
      generateHistoricalData()
    }
  }, [timeRange, currentWeather])

  if (!historicalData || !currentWeather) {
    return (
      <div className={`rounded-2xl p-6 card-shadow animate-slide-up ${theme.colors.glass}`}>
        <div className={`text-center ${theme.colors.text.muted}`}>
          <div className={`w-8 h-8 border-2 rounded-full animate-spin mx-auto mb-4 ${theme.isDarkMode ? 'border-white/30 border-t-white' : 'border-black/30 border-t-black'}`}></div>
          <p>Loading analytics data...</p>
        </div>
      </div>
    )
  }

  // Chart configurations
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: theme.isDarkMode ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)',
          font: { size: 12 }
        }
      },
      tooltip: {
        backgroundColor: theme.isDarkMode ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.9)',
        titleColor: theme.isDarkMode ? 'white' : 'black',
        bodyColor: theme.isDarkMode ? 'white' : 'black',
        borderColor: theme.isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: { 
          color: theme.isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' 
        },
        ticks: { 
          color: theme.isDarkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' 
        }
      },
      y: {
        grid: { 
          color: theme.isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' 
        },
        ticks: { 
          color: theme.isDarkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)' 
        }
      }
    }
  }

  // Temperature Trend Chart
  const temperatureData = {
    labels: historicalData.map(d => new Date(d.date).toLocaleDateString()),
    datasets: [
      {
        label: t.temperature,
        data: historicalData.map(d => d.temperature),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  }

  // Precipitation Bar Chart
  const precipitationData = {
    labels: historicalData.slice(-7).map(d => new Date(d.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Rainfall (mm)',
        data: historicalData.slice(-7).map(d => d.precipitation),
        backgroundColor: 'rgba(59, 130, 246, 0.6)',
        borderColor: '#3b82f6',
        borderWidth: 1
      }
    ]
  }

  // Weather Distribution Doughnut
  const weatherConditions = historicalData.reduce((acc, d) => {
    acc[d.condition] = (acc[d.condition] || 0) + 1
    return acc
  }, {})

  const weatherDistributionData = {
    labels: Object.keys(weatherConditions),
    datasets: [
      {
        data: Object.values(weatherConditions),
        backgroundColor: [
          '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'
        ],
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)'
      }
    ]
  }

  // Climate Overview Radar
  const climateData = {
    labels: [t.temperature, t.humidity, t.pressure, t.windSpeed, 'UV Index', 'Visibility'],
    datasets: [
      {
        label: 'Current',
        data: [
          (currentWeather.main.temp / 40) * 100,
          currentWeather.main.humidity,
          (currentWeather.main.pressure / 1050) * 100,
          (currentWeather.wind?.speed || 0) * 10,
          Math.random() * 100, // Mock UV
          (currentWeather.visibility / 10000) * 100
        ],
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: '#3b82f6',
        pointBackgroundColor: '#3b82f6'
      }
    ]
  }

  // Calculate statistics
  const stats = {
    avgTemp: Math.round(historicalData.reduce((sum, d) => sum + d.temperature, 0) / historicalData.length),
    maxTemp: Math.max(...historicalData.map(d => d.temperature)),
    minTemp: Math.min(...historicalData.map(d => d.temperature)),
    totalRain: historicalData.reduce((sum, d) => sum + d.precipitation, 0),
    rainyDays: historicalData.filter(d => d.precipitation > 0).length,
    avgHumidity: Math.round(historicalData.reduce((sum, d) => sum + d.humidity, 0) / historicalData.length),
    avgPressure: Math.round(historicalData.reduce((sum, d) => sum + d.pressure, 0) / historicalData.length)
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className={`rounded-2xl p-6 card-shadow ${theme.colors.glass}`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h2 className={`text-2xl font-bold mb-4 md:mb-0 ${theme.colors.text.primary}`}>{t.title}</h2>
          
          <div className="flex flex-wrap gap-3">
            {/* Time Range Selector */}
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className={`px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 ${theme.colors.card.primary} ${theme.colors.text.primary} ${theme.isDarkMode ? 'border-white/20 focus:ring-white/30' : 'border-black/20 focus:ring-black/30'}`}
            >
              <option value="7d" className={theme.isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}>{t.last7Days}</option>
              <option value="30d" className={theme.isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}>{t.last30Days}</option>
              <option value="1y" className={theme.isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}>{t.lastYear}</option>
            </select>

            {/* Metric Selector */}
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className={`px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 ${theme.colors.card.primary} ${theme.colors.text.primary} ${theme.isDarkMode ? 'border-white/20 focus:ring-white/30' : 'border-black/20 focus:ring-black/30'}`}
            >
              <option value="temperature" className={theme.isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}>{t.temperature}</option>
              <option value="humidity" className={theme.isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}>{t.humidity}</option>
              <option value="pressure" className={theme.isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}>{t.pressure}</option>
              <option value="windSpeed" className={theme.isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}>{t.windSpeed}</option>
            </select>
          </div>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          <StatCard label={t.avgTemp} value={`${stats.avgTemp}${tempUnit}`} color={theme.colors.text.accent} theme={theme} />
          <StatCard label={t.maxTemp} value={`${stats.maxTemp}${tempUnit}`} color={theme.colors.text.accent} theme={theme} />
          <StatCard label={t.minTemp} value={`${stats.minTemp}${tempUnit}`} color={theme.colors.text.accent} theme={theme} />
          <StatCard label={t.totalRain} value={`${stats.totalRain}mm`} color={theme.colors.text.accent} theme={theme} />
          <StatCard label={t.rainyDays} value={`${stats.rainyDays}`} color={theme.colors.text.accent} theme={theme} />
          <StatCard label={t.avgHumidity} value={`${stats.avgHumidity}%`} color={theme.colors.text.accent} theme={theme} />
          <StatCard label={t.avgPressure} value={`${stats.avgPressure}hPa`} color={theme.colors.text.accent} theme={theme} />
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperature Trend */}
        <div className={`rounded-2xl p-6 card-shadow ${theme.colors.glass}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme.colors.text.primary}`}>{t.temperatureTrend}</h3>
          <div className="h-64">
            <Line data={temperatureData} options={chartOptions} />
          </div>
        </div>

        {/* Precipitation Analysis */}
        <div className={`rounded-2xl p-6 card-shadow ${theme.colors.glass}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme.colors.text.primary}`}>{t.precipitationAnalysis}</h3>
          <div className="h-64">
            <Bar data={precipitationData} options={chartOptions} />
          </div>
        </div>

        {/* Weather Distribution */}
        <div className={`rounded-2xl p-6 card-shadow ${theme.colors.glass}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme.colors.text.primary}`}>{t.weatherDistribution}</h3>
          <div className="h-64">
            <Doughnut 
              data={weatherDistributionData} 
              options={{
                ...chartOptions,
                scales: undefined,
                plugins: {
                  ...chartOptions.plugins,
                  legend: {
                    ...chartOptions.plugins.legend,
                    position: 'bottom'
                  }
                }
              }} 
            />
          </div>
        </div>

        {/* Climate Overview */}
        <div className={`rounded-2xl p-6 card-shadow ${theme.colors.glass}`}>
          <h3 className={`text-lg font-semibold mb-4 ${theme.colors.text.primary}`}>{t.climateOverview}</h3>
          <div className="h-64">
            <Radar 
              data={climateData} 
              options={{
                ...chartOptions,
                scales: {
                  r: {
                    grid: { color: theme.isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' },
                    angleLines: { color: theme.isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' },
                    ticks: { 
                      color: theme.isDarkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                      backdropColor: 'transparent'
                    }
                  }
                }
              }} 
            />
          </div>
        </div>
      </div>

      {/* Insights Panel */}
      <div className={`rounded-2xl p-6 card-shadow ${theme.colors.glass}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme.colors.text.primary}`}>{t.insights}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InsightCard
            title="Temperature Trend"
            insight={`Average temperature has ${stats.avgTemp > 25 ? 'increased' : 'decreased'} compared to seasonal norms`}
            trend={stats.avgTemp > 25 ? 'up' : 'down'}
            theme={theme}
          />
          <InsightCard
            title="Precipitation Pattern"
            insight={`${stats.rainyDays} rainy days recorded with ${stats.totalRain}mm total rainfall`}
            trend={stats.totalRain > 50 ? 'up' : 'down'}
            theme={theme}
          />
        </div>
      </div>
    </div>
  )
}

const StatCard = ({ label, value, color, theme }) => (
  <div className={`text-center p-3 rounded-lg ${theme.colors.card.primary}`}>
    <p className={`text-xs mb-1 ${theme.colors.text.muted}`}>{label}</p>
    <p className={`font-bold text-lg ${color}`}>{value}</p>
  </div>
)

const InsightCard = ({ title, insight, trend, theme }) => (
  <div className={`p-4 rounded-lg ${theme.colors.card.primary}`}>
    <div className="flex items-center justify-between mb-2">
      <h4 className={`font-medium ${theme.colors.text.primary}`}>{title}</h4>
      <span className={`text-sm ${trend === 'up' ? 'text-green-400' : 'text-blue-400'}`}>
        {trend === 'up' ? '↗️' : '↘️'}
      </span>
    </div>
    <p className={`text-sm ${theme.colors.text.secondary}`}>{insight}</p>
  </div>
)

export default AnalyticsDashboard