# 🌤️ Weather App - Professional Weather Dashboard

A modern, feature-rich weather application built with React, Vite, and Tailwind CSS. This application provides comprehensive weather information with professional-grade analytics, interactive radar maps, and a beautiful user interface.

![Weather App](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.8-green)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3.6-cyan)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

### 🌍 **Multi-View Dashboard**
- **Overview** - Current weather conditions and forecasts
- **Weather Radar** - Interactive satellite maps with multiple layers
- **Analytics** - Professional data visualization and trends

### 🗺️ **Advanced Weather Maps**
- **Satellite View** - Real-time satellite imagery
- **Radar** - Precipitation radar with intensity levels
- **Temperature Maps** - Heat distribution visualization
- **Wind Patterns** - Wind speed and direction overlays
- **Humidity & Pressure** - Atmospheric condition maps
- **Interactive Controls** - Layer opacity and map type switching

### 📊 **Professional Analytics**
- **Historical Data** - 7-day, 30-day, and yearly trends
- **Temperature Charts** - Line graphs with trend analysis
- **Precipitation Analysis** - Bar charts and rainfall patterns
- **Weather Distribution** - Pie charts showing condition breakdown
- **Climate Overview** - Radar charts for multi-metric analysis
- **Smart Insights** - AI-powered weather pattern recognition

### 🎯 **Core Weather Features**
- **Real-time Data** - Current conditions from OpenWeatherMap API
- **24-Hour Forecast** - Hourly predictions with precipitation probability
- **7-Day Forecast** - Extended outlook with temperature ranges
- **Air Quality Index** - AQI monitoring with health recommendations
- **Location Services** - GPS auto-detection with manual search fallback
- **Favorite Cities** - Save and manage preferred locations

### 🌐 **User Experience**
- **Multi-language Support** - English and Indonesian
- **Unit Conversion** - Celsius/Fahrenheit and metric/imperial
- **Responsive Design** - Mobile-first approach with desktop optimization
- **Dark Theme** - Professional glass-morphism design
- **Smooth Animations** - Fluid transitions and loading states
- **PWA Ready** - Installable as mobile/desktop app

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- OpenWeatherMap API key (free)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/HilmiKhaidarN/WeatherApp.git
cd WeatherApp
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
Create a `.env` file in the root directory:
```bash
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)

4. **Start development server**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
```

## 🏗️ Project Structure

```
src/
├── api/
│   └── weatherApi.js          # API integration and error handling
├── components/
│   ├── AnalyticsDashboard.jsx # Professional data visualization
│   ├── WeatherRadar.jsx       # Interactive satellite maps
│   ├── WeatherCard.jsx        # Current weather display
│   ├── ForecastHourly.jsx     # 24-hour forecast component
│   ├── ForecastDaily.jsx      # 7-day forecast with charts
│   ├── AQICard.jsx           # Air quality monitoring
│   ├── SearchBar.jsx         # City search with autocomplete
│   ├── Icons.jsx             # Professional SVG icon library
│   └── Loader.jsx            # Loading states and skeletons
├── hooks/
│   └── useWeather.js         # Custom weather data management
├── utils/
│   ├── formatDate.js         # Date/time formatting utilities
│   └── weatherTheme.js       # Theme and styling functions
├── pages/
│   └── Home.jsx              # Main application layout
├── App.jsx                   # Root component with theme management
└── main.jsx                  # Application entry point
```

## 🛠️ Technologies Used

- **Frontend Framework**: React 18 with Hooks
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS with custom components
- **Maps**: Leaflet with React-Leaflet integration
- **Charts**: Chart.js with React-Chartjs-2
- **API**: OpenWeatherMap for weather data
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **Date Handling**: Custom utilities with internationalization

## 🎨 Design System

- **Glass Morphism**: Modern translucent UI elements
- **Dynamic Themes**: Background changes based on weather conditions
- **Professional Icons**: Custom SVG icon library
- **Responsive Grid**: Mobile-first layout system
- **Smooth Animations**: CSS transitions and loading states

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Hilmi Khaidar N**
- GitHub: [@HilmiKhaidarN](https://github.com/HilmiKhaidarN)

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for weather data API
- [Leaflet](https://leafletjs.com/) for interactive maps
- [Chart.js](https://www.chartjs.org/) for data visualization
- [Tailwind CSS](https://tailwindcss.com/) for styling framework
- [React](https://reactjs.org/) for the amazing framework

---

⭐ **Star this repository if you found it helpful!**