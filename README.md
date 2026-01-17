# Weather App

Modern, responsive weather application built with React, Vite, and Tailwind CSS. Features real-time weather data, forecasts, air quality monitoring, and dynamic themes.

## Features

- **Real-time Weather Data** - Current conditions with detailed metrics
- **24-Hour & 7-Day Forecasts** - Comprehensive weather predictions
- **Air Quality Index** - Monitor air pollution levels
- **Auto Location Detection** - GPS-based location with manual fallback
- **City Search** - Debounced search with autocomplete
- **Favorite Cities** - Save and quickly access preferred locations
- **Dynamic Themes** - Background changes based on weather conditions
- **Multi-language Support** - English and Indonesian
- **Unit Toggle** - Celsius/Fahrenheit and metric/imperial
- **PWA Ready** - Installable as mobile app
- **Responsive Design** - Mobile-first approach

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Chart.js** - Temperature visualization
- **OpenWeatherMap API** - Weather data provider

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the root directory:
```bash
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

## Project Structure

```
src/
├── api/
│   └── weatherApi.js          # API calls and error handling
├── components/
│   ├── SearchBar.jsx          # City search with autocomplete
│   ├── WeatherCard.jsx        # Current weather display
│   ├── ForecastHourly.jsx     # 24-hour forecast
│   ├── ForecastDaily.jsx      # 7-day forecast with chart
│   ├── AQICard.jsx           # Air quality index
│   └── Loader.jsx            # Loading states and skeletons
├── hooks/
│   └── useWeather.js         # Weather data management
├── utils/
│   ├── formatDate.js         # Date/time formatting
│   └── weatherTheme.js       # Theme and utility functions
├── pages/
│   └── Home.jsx              # Main application page
├── App.jsx                   # Root component
└── main.jsx                  # Application entry point
```

## Key Features Implementation

### Dynamic Theming
- Automatic theme switching based on weather conditions
- Day/night cycle detection
- Smooth transitions between themes

### Performance Optimizations
- Debounced search input
- API call optimization
- Skeleton loading states
- Memoized components where needed

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly

### Error Handling
- Comprehensive API error handling
- Graceful fallbacks for location services
- User-friendly error messages
- Retry mechanisms

## API Integration

The app integrates with OpenWeatherMap API endpoints:
- Current Weather Data
- 5-Day Weather Forecast
- Air Pollution Data
- Geocoding for city search

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - feel free to use this project for learning or commercial purposes.