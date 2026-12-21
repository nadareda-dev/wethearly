import axios from 'axios';

// Keys are read from a local .env file at build time (see .env.example).
const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
export const getWeatherData = async (city) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric', 
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
};

export const getForecastData = async (city) => {
  const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";
  
  const response = await fetch(`${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`);
  if (!response.ok) {
    throw new Error("Forecast data not found");
  }
  return await response.json();
};
