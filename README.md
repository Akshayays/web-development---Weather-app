# Weather App 🌤️

A responsive web application that fetches and displays weather data from a free API based on user input or current location.

## Features

- **Current Location Detection**: Automatically detect your location using browser geolocation
- **City Search**: Search for weather in any city around the world
- **Current Weather Display**: Shows temperature, weather conditions, and weather icon
- **Detailed Weather Information**:
  - Wind Speed
  - Humidity
  - Atmospheric Pressure
  - Visibility
  - "Feels Like" Temperature
  - Cloud Coverage
  - Sunrise & Sunset Times

- **5-Day Forecast**: See weather predictions for the next 5 days
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern gradient background with smooth animations and hover effects

## Technical Stack

- **HTML5**: Semantic markup for the page structure
- **CSS3**: Advanced styling with gradients, flexbox, grid, and animations
- **JavaScript (Vanilla)**: All functionality implemented without external dependencies
- **APIs Used**:
  - **Open-Meteo API**: Free weather data (no authentication needed)
  - **Nominatim API**: OpenStreetMap reverse geocoding for city names

## How to Use

1. **Open the App**: Open `index.html` in a web browser
2. **View Current Weather**: 
   - The app loads with London's weather by default
   - Click the 📍 button to use your current location (requires location permission)
3. **Search for a City**:
   - Enter a city name in the search box
   - Click "Search" or press Enter
   - Wait for the weather data to load

## Files

- **index.html**: Main page structure and layout
- **styles.css**: All styling, animations, and responsive design
- **script.js**: Weather API integration and data display logic
- **README.md**: This documentation file

## API Endpoints

### Weather Data
- **Endpoint**: `https://api.open-meteo.com/v1/forecast`
- **Parameters**:
  - `latitude`: Location latitude
  - `longitude`: Location longitude
  - Returns: Current weather and 5-day forecast

### Geocoding
- **Reverse Geocoding**: Converts coordinates to city names
  - **Endpoint**: `https://nominatim.openstreetmap.org/reverse`
- **Forward Geocoding**: Converts city names to coordinates
  - **Endpoint**: `https://nominatim.openstreetmap.org/search`

## Weather Code Reference (WMO)

The app interprets WMO Weather Codes:
- 0: Clear sky ☀️
- 1: Mainly clear ☀️
- 2: Partly cloudy ⛅
- 3: Overcast ☁️
- 45-48: Foggy 🌫️
- 51-65: Drizzle/Rain 🌦️🌧️
- 71-86: Snow ❄️
- 95-99: Thunderstorm ⛈️

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Notes

- The app requires an internet connection to fetch weather data
- Browser location permission is required to use the "Use current location" feature
- The free APIs have rate limits, so excessive requests may be throttled
- Weather data is automatically localized to the selected region's timezone

## Future Enhancements

- Add hourly forecast
- Save favorite locations
- Weather alerts and warnings
- Historical weather data
- Multiple language support
- Dark/Light theme toggle
- Precipitation charts
- Air quality index

## License

This project is free to use and modify for personal and educational purposes.
