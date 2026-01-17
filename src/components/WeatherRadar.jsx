import React, { useState, useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { 
  SatelliteIcon, 
  RadarIcon, 
  PrecipitationIcon, 
  WindMapIcon, 
  TemperatureMapIcon, 
  HumidityMapIcon, 
  DewPointIcon, 
  PressureMapIcon, 
  CloudMapIcon,
  MapIcon
} from './Icons'

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const WeatherRadar = ({ location, language = 'en' }) => {
  const theme = useTheme()
  const [activeLayer, setActiveLayer] = useState('precipitation')
  const [opacity, setOpacity] = useState(0.6)
  const [mapType, setMapType] = useState('street') // street, satellite
  const mapRef = useRef(null)

  const texts = {
    en: {
      title: 'Weather Radar',
      precipitation: 'Precipitation',
      wind: 'Wind Speed',
      temperature: 'Temperature',
      pressure: 'Pressure',
      clouds: 'Clouds',
      opacity: 'Layer Opacity',
      currentLocation: 'Current Location'
    },
    id: {
      title: 'Radar Cuaca',
      precipitation: 'Curah Hujan',
      wind: 'Kecepatan Angin',
      temperature: 'Suhu',
      pressure: 'Tekanan',
      clouds: 'Awan',
      opacity: 'Transparansi Layer',
      currentLocation: 'Lokasi Saat Ini'
    }
  }

  const t = texts[language]

  // OpenWeatherMap layers
  const weatherLayers = {
    satellite: {
      url: `https://tile.openweathermap.org/map/satellite/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Satellite' : 'Satelit',
      icon: <SatelliteIcon className="w-6 h-6" />
    },
    radar: {
      url: `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Radar' : 'Radar',
      icon: <RadarIcon className="w-6 h-6" />
    },
    precipitation: {
      url: `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Precipitation' : 'Curah Hujan',
      icon: <PrecipitationIcon className="w-6 h-6" />
    },
    wind: {
      url: `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Wind' : 'Angin',
      icon: <WindMapIcon className="w-6 h-6" />
    },
    temperature: {
      url: `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Temperature' : 'Suhu',
      icon: <TemperatureMapIcon className="w-6 h-6" />
    },
    humidity: {
      url: `https://tile.openweathermap.org/map/humidity_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Humidity' : 'Kelembaban',
      icon: <HumidityMapIcon className="w-6 h-6" />
    },
    dewpoint: {
      url: `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Dew Point' : 'Titik Embun',
      icon: <DewPointIcon className="w-6 h-6" />
    },
    pressure: {
      url: `https://tile.openweathermap.org/map/pressure_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Pressure' : 'Tekanan',
      icon: <PressureMapIcon className="w-6 h-6" />
    },
    clouds: {
      url: `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`,
      name: language === 'en' ? 'Clouds' : 'Awan',
      icon: <CloudMapIcon className="w-6 h-6" />
    }
  }

  const defaultCenter = location ? [location.lat, location.lon] : [-6.2088, 106.8456]

  // Custom component to add weather layer
  const WeatherLayer = ({ layerUrl, opacity }) => {
    const map = useMap()

    useEffect(() => {
      const weatherLayer = L.tileLayer(layerUrl, {
        opacity: opacity,
        attribution: '© OpenWeatherMap'
      })

      weatherLayer.addTo(map)

      return () => {
        map.removeLayer(weatherLayer)
      }
    }, [map, layerUrl, opacity])

    return null
  }

  // Wind direction arrows component
  const WindArrows = ({ location }) => {
    const map = useMap()
    const [windData, setWindData] = useState(null)

    useEffect(() => {
      // Simulate wind data - in real app, fetch from API
      const mockWindData = [
        { lat: location.lat + 0.01, lon: location.lon + 0.01, speed: 15, direction: 45 },
        { lat: location.lat - 0.01, lon: location.lon - 0.01, speed: 12, direction: 180 },
        { lat: location.lat + 0.02, lon: location.lon - 0.01, speed: 8, direction: 270 },
      ]
      setWindData(mockWindData)
    }, [location])

    useEffect(() => {
      if (!windData || !map) return

      const windArrows = windData.map(wind => {
        const arrowIcon = L.divIcon({
          html: `
            <div style="
              transform: rotate(${wind.direction}deg);
              font-size: 20px;
              color: #3b82f6;
              text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
            ">
              ↑
            </div>
          `,
          className: 'wind-arrow',
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        })

        return L.marker([wind.lat, wind.lon], { icon: arrowIcon })
          .bindPopup(`Wind: ${wind.speed} m/s, ${wind.direction}°`)
          .addTo(map)
      })

      return () => {
        windArrows.forEach(arrow => map.removeLayer(arrow))
      }
    }, [map, windData])

    return null
  }

  return (
    <div className={`rounded-2xl p-6 card-shadow animate-slide-up ${theme.colors.glass}`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className={`text-xl font-semibold ${theme.colors.text.primary}`}>{t.title}</h3>
        
        {/* Map Type Toggle */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMapType(mapType === 'street' ? 'satellite' : 'street')}
            className={`px-3 py-2 rounded-lg transition-colors duration-200 text-sm flex items-center space-x-2 ${theme.colors.button.secondary}`}
          >
            {mapType === 'street' ? (
              <>
                <SatelliteIcon className="w-4 h-4" />
                <span>Satellite</span>
              </>
            ) : (
              <>
                <MapIcon className="w-4 h-4" />
                <span>Street</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Advanced Layer Selector */}
      <div className="mb-6">
        <h4 className={`text-sm font-medium mb-3 ${theme.colors.text.secondary}`}>{language === 'en' ? 'WEATHER MAPS' : 'PETA CUACA'}</h4>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
          {Object.entries(weatherLayers).map(([key, layer]) => (
            <button
              key={key}
              onClick={() => setActiveLayer(key)}
              className={`p-3 rounded-xl transition-all duration-200 text-center border-2 ${
                activeLayer === key
                  ? `${theme.colors.button.active} shadow-lg`
                  : `${theme.colors.card.primary} ${theme.colors.card.hover} ${theme.colors.text.muted} border-transparent`
              }`}
            >
              <div className="flex justify-center mb-2">{layer.icon}</div>
              <div className="text-xs font-medium">{layer.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Opacity Control */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className={`text-sm ${theme.colors.text.secondary}`}>{t.opacity}</label>
          <span className={`text-sm ${theme.colors.text.muted}`}>{Math.round(opacity * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={opacity}
          onChange={(e) => setOpacity(parseFloat(e.target.value))}
          className={`w-full h-2 rounded-lg appearance-none cursor-pointer slider ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}
        />
      </div>

      {/* Map Container */}
      <div className={`h-96 rounded-xl overflow-hidden relative ${theme.isDarkMode ? 'border border-white/20' : 'border border-black/20'}`}>
        {/* Layer Info Badge */}
        <div className={`absolute top-4 left-4 z-10 backdrop-blur-sm rounded-lg px-3 py-2 ${theme.isDarkMode ? 'bg-black/50' : 'bg-white/50'}`}>
          <div className="flex items-center space-x-2">
            <div className={theme.colors.text.primary}>{weatherLayers[activeLayer].icon}</div>
            <div>
              <div className={`text-sm font-medium ${theme.colors.text.primary}`}>{weatherLayers[activeLayer].name}</div>
              <div className={`text-xs ${theme.colors.text.muted}`}>Opacity: {Math.round(opacity * 100)}%</div>
            </div>
          </div>
        </div>

        <MapContainer
          center={defaultCenter}
          zoom={10}
          style={{ height: '100%', width: '100%' }}
          ref={mapRef}
        >
          {/* Dynamic Base Map */}
          {mapType === 'street' ? (
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='© OpenStreetMap contributors'
            />
          ) : (
            <TileLayer
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              attribution='© Esri, Maxar, Earthstar Geographics'
            />
          )}
          
          {/* Weather Layer */}
          <WeatherLayer 
            layerUrl={weatherLayers[activeLayer].url} 
            opacity={opacity}
          />
          
          {/* Current Location Marker */}
          {location && (
            <Marker position={[location.lat, location.lon]}>
              <Popup>
                <div className="text-center">
                  <strong>{t.currentLocation}</strong><br/>
                  {location.name}
                </div>
              </Popup>
            </Marker>
          )}
          
          {/* Wind Arrows for wind layer */}
          {activeLayer === 'wind' && location && (
            <WindArrows location={location} />
          )}
        </MapContainer>
      </div>

      {/* Enhanced Legend */}
      <div className={`mt-4 p-4 rounded-lg ${theme.colors.card.primary}`}>
        <div className="flex justify-between items-center mb-3">
          <h4 className={`font-medium text-sm flex items-center space-x-2 ${theme.colors.text.primary}`}>
            <div>{weatherLayers[activeLayer].icon}</div>
            <span>{weatherLayers[activeLayer].name}</span>
          </h4>
          <div className={`text-xs flex items-center space-x-1 ${theme.colors.text.muted}`}>
            {mapType === 'street' ? (
              <>
                <MapIcon className="w-3 h-3" />
                <span>Street View</span>
              </>
            ) : (
              <>
                <SatelliteIcon className="w-3 h-3" />
                <span>Satellite View</span>
              </>
            )}
          </div>
        </div>
        
        <div className={`text-sm ${theme.colors.text.secondary}`}>
          <div className="flex justify-between items-center mb-2">
            <span>📍 {t.currentLocation}</span>
            {activeLayer === 'wind' && <span>↑ Wind Direction</span>}
          </div>
          
          {/* Dynamic Legend Content */}
          {activeLayer === 'precipitation' && (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-300 rounded"></div>
                  <span className="text-xs">Light</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-xs">Moderate</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-700 rounded"></div>
                  <span className="text-xs">Heavy</span>
                </div>
              </div>
            </div>
          )}
          
          {activeLayer === 'temperature' && (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-400 rounded"></div>
                  <span className="text-xs">Cold</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-green-400 rounded"></div>
                  <span className="text-xs">Mild</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-red-400 rounded"></div>
                  <span className="text-xs">Hot</span>
                </div>
              </div>
            </div>
          )}
          
          {activeLayer === 'wind' && (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-green-400 rounded"></div>
                  <span className="text-xs">Light</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                  <span className="text-xs">Moderate</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-red-400 rounded"></div>
                  <span className="text-xs">Strong</span>
                </div>
              </div>
            </div>
          )}
          
          {activeLayer === 'pressure' && (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-red-400 rounded"></div>
                  <span className="text-xs">Low</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-green-400 rounded"></div>
                  <span className="text-xs">Normal</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-400 rounded"></div>
                  <span className="text-xs">High</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default WeatherRadar