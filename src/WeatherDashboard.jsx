import React, { useState, useEffect } from 'react';

const WeatherDashboard = () => {
  const [city, setCity] = useState('New York');
  const [inputValue, setInputValue] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = 'd444aa78881b467f9da6c5d466ae5952'; 
  useEffect(() => {
    
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(
          `https://api.weatherbit.io/v2.0/current?city=${city}&key=${API_KEY}`,
          { signal } 
        );

        if (!response.ok) {
          throw new Error('City not found or API limit reached');
        }

        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
          setWeather(data.data[0]);
        } else {
          throw new Error('No data available for this location');
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          console.log('Fetch aborted');
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();

   
    return () => {
      controller.abort();
    };
  }, [city]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setCity(inputValue);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Weather Dashboard</h2>
      
   
      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Enter city name..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>
          Get Weather
        </button>
      </form>

    
      <div className="weather-display">
        {loading && <p>Loading weather data...</p>}
        
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}

        {weather && !loading && !error && (
          <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', maxWidth: '300px' }}>
            <h3>{weather.city_name}, {weather.country_code}</h3>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <img 
                    src={`https://www.weatherbit.io/static/img/icons/${weather.weather.icon}.png`} 
                    alt="weather icon" 
                    style={{ width: '50px' }}
                />
                <span style={{ fontSize: '24px', fontWeight: 'bold' }}>{weather.temp}°C</span>
            </div>
            <p><strong>Conditions:</strong> {weather.weather.description}</p>
            <p><strong>Feels like:</strong> {weather.app_temp}°C</p>
            <p><strong>Humidity:</strong> {weather.rh}%</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherDashboard;