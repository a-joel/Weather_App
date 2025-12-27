// src/components/WeatherApp.jsx
import { useState, useEffect } from 'react';
import './WeatherApp.css';
import weatherApi from '../components/api/api';

const WeatherApp = () => {
  const [city, setCity] = useState('Mumbai'); // Default city in India
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      // Restrict to India using country code 'IN'
      const response = await weatherApi.get('', {
        params: { q: `${cityName},IN` },
      });
      setWeather(response.data);
    } catch (err) {
      setError('City not found or API error. Try another Indian city.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city.trim());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      
      <div className="weather-app">
  <h1>India Weather</h1>

  <form className="search-form" onSubmit={handleSearch}>
    <input
      type="text"
      value={city}
      onChange={(e) => setCity(e.target.value)}
      placeholder="Enter Indian city (e.g., Delhi, Bangalore)"
    />
    <button type="submit">Search</button>
  </form>

  {loading ? (
    <div className="weather-message">Loading weather...</div>
  ) : error ? (
    <div className="weather-message weather-error">{error}</div>
  ) : weather ? (
    <div className="weather-data">
      <h2>{weather.name}, India</h2>
      <div className="temp">{Math.round(weather.main.temp)}°C</div>
      <div className="description">{weather.weather[0].description}</div>
      <div className="weather-details">
        <div>Feels like: {Math.round(weather.main.feels_like)}°C</div>
        <div>Humidity: {weather.main.humidity}%</div>
      </div>
    </div>
  ) : null}
</div>
    </div>
  );
};

export default WeatherApp;