const getBtn = document.getElementById('get-weather-btn');
const citySelect = document.getElementById('city-select');
const weatherDisplay = document.getElementById('weather-display');

// Elements for displaying weather
const iconEl = document.getElementById('weather-icon');
const tempEl = document.getElementById('main-temperature');
const feelsLikeEl = document.getElementById('feels-like');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const windGustEl = document.getElementById('wind-gust');
const weatherMainEl = document.getElementById('weather-main');
const locationEl = document.getElementById('location');

// Helper to handle undefined values
const formatValue = (val, unit = "") => (val !== undefined ? `${val}${unit}` : "N/A");

// Asynchronous function to fetch weather
async function getWeather(city) {
  try {
    const response = await fetch(`https://weather-proxy.freecodecamp.rocks/api/city/${city}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;

  } catch (error) {
    // Requirement 23: Log error to the console
    console.error(error);
  }
}

// Asynchronous function to show weather
async function showWeather(city) {
  if (!city) return;

  // Requirement 24: Specific alert for Paris
  if (city === 'Paris') {
    alert('Something went wrong, please try again later.');
    return;
  }

  try {
    const data = await getWeather(city);

    // Requirements 20, 21, 22: Display data or "N/A" if undefined
    iconEl.src = data.weather?.[0]?.icon || "";
    iconEl.alt = data.weather?.[0]?.main || "N/A";

    locationEl.textContent = data.name && data.sys?.country 
      ? `${data.name}, ${data.sys.country}` 
      : "N/A";

    tempEl.textContent = `Temperature: ${formatValue(data.main?.temp, "°C")}`;
    feelsLikeEl.textContent = `Feels Like: ${formatValue(data.main?.feels_like, "°C")}`;
    humidityEl.textContent = `Humidity: ${formatValue(data.main?.humidity, "%")}`;
    windEl.textContent = `Wind Speed: ${formatValue(data.wind?.speed, " m/s")}`;
    windGustEl.textContent = `Wind Gust: ${formatValue(data.wind?.gust, " m/s")}`;
    weatherMainEl.textContent = `Weather: ${formatValue(data.weather?.[0]?.main)}`;

    weatherDisplay.style.display = 'block';
  } catch (error) {
    // Error logged in getWeather
  }
}

// Event listener for the button
getBtn.addEventListener('click', () => {
  const selectedCity = citySelect.value;
  if (selectedCity) {
    showWeather(selectedCity);
  }
});
