// Weather App JavaScript

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const weatherContainer = document.getElementById('weatherContainer');
const loadingDiv = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');

// Weather elements
const locationElement = document.getElementById('location');
const dateElement = document.getElementById('date');
const temperatureElement = document.getElementById('temperature');
const weatherDescElement = document.getElementById('weatherDesc');
const weatherIconElement = document.getElementById('weatherIcon');
const windSpeedElement = document.getElementById('windSpeed');
const humidityElement = document.getElementById('humidity');
const pressureElement = document.getElementById('pressure');
const visibilityElement = document.getElementById('visibility');
const feelsLikeElement = document.getElementById('feelsLike');
const cloudCoverElement = document.getElementById('cloudCover');
const sunriseElement = document.getElementById('sunrise');
const sunsetElement = document.getElementById('sunset');
const forecastContainer = document.getElementById('forecastContainer');

// Weather icons mapping
const weatherIcons = {
    'clear': '☀️',
    'partly cloudy': '⛅',
    'overcast': '☁️',
    'drizzle': '🌦️',
    'rain': '🌧️',
    'snow': '❄️',
    'thunderstorm': '⛈️'
};

// Get weather icon based on WMO code
function getWeatherIcon(wmoCode, isDay = true) {
    if (wmoCode === 0 || wmoCode === 1) return '☀️'; // Clear, Mainly clear
    if (wmoCode === 2) return '⛅'; // Partly cloudy
    if (wmoCode === 3) return '☁️'; // Overcast
    if (wmoCode === 45 || wmoCode === 48) return '🌫️'; // Foggy
    if (wmoCode === 51 || wmoCode === 53 || wmoCode === 55) return '🌦️'; // Drizzle
    if (wmoCode === 61 || wmoCode === 63 || wmoCode === 65) return '🌧️'; // Rain
    if (wmoCode === 71 || wmoCode === 73 || wmoCode === 75 || wmoCode === 77 || wmoCode === 85 || wmoCode === 86) return '❄️'; // Snow
    if (wmoCode === 80 || wmoCode === 81 || wmoCode === 82) return '🌧️'; // Rain showers
    if (wmoCode === 95 || wmoCode === 96 || wmoCode === 99) return '⛈️'; // Thunderstorm
    return '🌡️'; // Default
}

// Get weather description from WMO code
function getWeatherDescription(wmoCode) {
    if (wmoCode === 0) return 'Clear sky';
    if (wmoCode === 1) return 'Mainly clear';
    if (wmoCode === 2) return 'Partly cloudy';
    if (wmoCode === 3) return 'Overcast';
    if (wmoCode === 45) return 'Foggy';
    if (wmoCode === 48) return 'Depositing rime fog';
    if (wmoCode === 51 || wmoCode === 53 || wmoCode === 55) return 'Drizzle';
    if (wmoCode === 61 || wmoCode === 63 || wmoCode === 65) return 'Rain';
    if (wmoCode === 71 || wmoCode === 73 || wmoCode === 75) return 'Snow';
    if (wmoCode === 77) return 'Snow grains';
    if (wmoCode === 80 || wmoCode === 81 || wmoCode === 82) return 'Rain showers';
    if (wmoCode === 85 || wmoCode === 86) return 'Snow showers';
    if (wmoCode === 95) return 'Thunderstorm';
    if (wmoCode === 96) return 'Thunderstorm with hail';
    if (wmoCode === 99) return 'Thunderstorm with hail';
    return 'Unknown';
}

// Show loading state
function showLoading() {
    loadingDiv.style.display = 'block';
    weatherContainer.classList.add('hidden');
    errorMessage.classList.remove('show');
}

// Hide loading state
function hideLoading() {
    loadingDiv.style.display = 'none';
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    weatherContainer.classList.add('hidden');
    loadingDiv.style.display = 'none';
}

// Get city name from coordinates using reverse geocoding
async function getLocationName(latitude, longitude) {
    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
        );
        const data = await response.json();
        
        // Extract city or town name
        if (data.address) {
            const city = data.address.city || data.address.town || data.address.village || data.address.county;
            const country = data.address.country;
            return city ? `${city}, ${country}` : `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;
        }
        return `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;
    } catch (error) {
        console.error('Geocoding error:', error);
        return `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;
    }
}

// Get coordinates from city name
async function getCoordinates(cityName) {
    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)}&format=json&limit=1`
        );
        const data = await response.json();
        
        if (data.length === 0) {
            throw new Error('Location not found');
        }
        
        return {
            latitude: parseFloat(data[0].lat),
            longitude: parseFloat(data[0].lon),
            name: data[0].display_name
        };
    } catch (error) {
        throw new Error('Unable to find location. Please try another city name.');
    }
}

// Fetch weather data from Open-Meteo API
async function fetchWeatherData(latitude, longitude) {
    try {
        showLoading();
        
        // Get location name
        const locationName = await getLocationName(latitude, longitude);
        
        // Fetch weather data
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,visibility,pressure_msl,cloud_cover&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`
        );
        
        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }
        
        const data = await response.json();
        hideLoading();
        
        // Display weather data
        displayWeather(data, locationName);
        errorMessage.classList.remove('show');
    } catch (error) {
        showError(`Error fetching weather: ${error.message}`);
        console.error('Weather fetch error:', error);
    }
}

// Display current weather
function displayWeather(data, locationName) {
    const current = data.current;
    const daily = data.daily;
    
    // Update location and date
    locationElement.textContent = locationName;
    const now = new Date();
    dateElement.textContent = now.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Update current weather
    temperatureElement.textContent = `${Math.round(current.temperature_2m)}°C`;
    const weatherDesc = getWeatherDescription(current.weather_code);
    weatherDescElement.textContent = weatherDesc;
    weatherIconElement.textContent = getWeatherIcon(current.weather_code);
    
    // Update details
    windSpeedElement.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    humidityElement.textContent = `${current.relative_humidity_2m}%`;
    pressureElement.textContent = `${Math.round(current.pressure_msl)} hPa`;
    visibilityElement.textContent = `${(current.visibility / 1000).toFixed(1)} km`;
    feelsLikeElement.textContent = `${Math.round(current.apparent_temperature)}°C`;
    cloudCoverElement.textContent = `${current.cloud_cover}%`;
    
    // Update sun info
    const sunriseTime = new Date(daily.sunrise[0]);
    const sunsetTime = new Date(daily.sunset[0]);
    sunriseElement.textContent = sunriseTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    sunsetElement.textContent = sunsetTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    // Display forecast
    displayForecast(daily);
    
    // Show weather container
    weatherContainer.classList.remove('hidden');
}

// Display 5-day forecast
function displayForecast(daily) {
    forecastContainer.innerHTML = '';
    
    // Display next 5 days (skip first day as it's today)
    for (let i = 1; i < Math.min(6, daily.time.length); i++) {
        const date = new Date(daily.time[i]);
        const maxTemp = Math.round(daily.temperature_2m_max[i]);
        const minTemp = Math.round(daily.temperature_2m_min[i]);
        const weatherCode = daily.weather_code[i];
        const icon = getWeatherIcon(weatherCode);
        const desc = getWeatherDescription(weatherCode);
        
        const forecastCard = document.createElement('div');
        forecastCard.className = 'forecast-card';
        forecastCard.innerHTML = `
            <div class="forecast-date">${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
            <div class="forecast-icon">${icon}</div>
            <div class="forecast-desc">${desc}</div>
            <div class="forecast-temp">${maxTemp}°C</div>
            <div class="forecast-temp-low">${minTemp}°C</div>
        `;
        forecastContainer.appendChild(forecastCard);
    }
}

// Handle search by city name
async function handleSearch() {
    const cityName = searchInput.value.trim();
    if (!cityName) {
        showError('Please enter a city name');
        return;
    }
    
    try {
        showLoading();
        const location = await getCoordinates(cityName);
        searchInput.value = '';
        await fetchWeatherData(location.latitude, location.longitude);
    } catch (error) {
        showError(error.message);
    }
}

// Handle geolocation
function handleGeolocation() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }
    
    showLoading();
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherData(latitude, longitude);
        },
        (error) => {
            let errorMsg = 'Unable to get your location';
            if (error.code === 1) {
                errorMsg = 'Location permission denied. Please enable location access and try again.';
            } else if (error.code === 2) {
                errorMsg = 'Location information is unavailable.';
            } else if (error.code === 3) {
                errorMsg = 'Location request timed out.';
            }
            showError(errorMsg);
        }
    );
}

// Event listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});
locationBtn.addEventListener('click', handleGeolocation);

// Load default location (London) on page load
window.addEventListener('load', () => {
    // Show default location automatically
    fetchWeatherData(51.5074, -0.1278); // London coordinates
});
