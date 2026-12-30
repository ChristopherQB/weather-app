import React, { useEffect, useState, useRef, useCallback } from 'react';
import './Weather.css';
import search_icon from '../assets/search.png';
import clear_icon from '../assets/clear.png';
import cloud_icon from '../assets/cloud.png';
import drizzle_icon from '../assets/drizzle.png';
import rain_icon from '../assets/rain.png';
import snow_icon from '../assets/snow.png';
import wind_icon from '../assets/wind.png';
import humidity_icon from '../assets/humidity.png';

const allIcons = {
  "01d": clear_icon,
  "01n": clear_icon,
  "02d": cloud_icon,
  "02n": cloud_icon,
  "03d": cloud_icon,
  "03n": cloud_icon,
  "04d": drizzle_icon,
  "04n": drizzle_icon,
  "09d": rain_icon,
  "09n": rain_icon,
  "10d": rain_icon,
  "10n": rain_icon,
  "13d": snow_icon,
  "13n": snow_icon,
};

const Weather = () => {
  const inputRef = useRef();
  const requestRef = useRef();
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const search = useCallback(async (city) => {
    requestRef.current?.abort();
    const cityName = city.trim();
    setWeatherData(null);
    if (!cityName) {
      setIsLoading(false);
      setErrorMessage("Enter a city name.");
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;
    setErrorMessage("");
    setIsLoading(true);

    try {
      const params = new URLSearchParams({
        q: cityName,
        units: "metric",
        appid: import.meta.env.VITE_APP_ID,
      });
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`, {
        signal: controller.signal,
      });
      const data = await response.json();
      if (controller.signal.aborted) return;

      if (!response.ok) {
        setErrorMessage(data.message || "Weather data is unavailable.");
        return;
      }

      const icon = allIcons[data.weather[0].icon] || clear_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      });
    } catch {
      if (!controller.signal.aborted) setErrorMessage("Unable to load the weather. Try again.");
    } finally {
      if (!controller.signal.aborted) {
        requestRef.current = null;
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    search("London");
    return () => requestRef.current?.abort();
  }, [search]);

  return (
    <div className='weather'>
      <form className='search-bar' onSubmit={(event) => {
        event.preventDefault();
        search(inputRef.current.value);
      }}>
        <input ref={inputRef} type="text" aria-label="City name" placeholder='Search city...' />
        <button type="submit" aria-label="Search">
          <img src={search_icon} alt="" />
        </button>
      </form>

      {isLoading && <p className='weather-status' role="status">Loading weather…</p>}
      {errorMessage && <p className='weather-status' role="alert">{errorMessage}</p>}

      {weatherData && (
        <>
          <img src={weatherData.icon} alt="Weather Icon" className='weather-icon' />
          <p className='temperature'>{weatherData.temperature}°C</p>
          <p className='location'>{weatherData.location}</p>
          <div className='weather-data'>
            <div className='col'>
              <img src={humidity_icon} alt='Humidity' />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className='col'>
              <img src={wind_icon} alt='Wind Speed' />
              <div>
                <p>{weatherData.windSpeed} m/s</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;
