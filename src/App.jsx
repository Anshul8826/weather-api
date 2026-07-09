import { useState } from "react";

// Get your free API key from https://openweathermap.org/api
// Paste it below in place of "YOUR_API_KEY_HERE"
const API_KEY = "183d2ccd12504c30fd4af151f430001c";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        setError(data.message || "City not found");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Weather App</h1>

      <form onSubmit={getWeather} className="search-form">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="desc">{weather.weather[0].description}</p>

          <div className="details">
            <div>
              <span>Feels Like</span>
              <p>{Math.round(weather.main.feels_like)}°C</p>
            </div>
            <div>
              <span>Humidity</span>
              <p>{weather.main.humidity}%</p>
            </div>
            <div>
              <span>Wind Speed</span>
              <p>{weather.wind.speed} m/s</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
