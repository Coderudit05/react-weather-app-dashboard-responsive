import api from "./axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// this function fetches weather data by city name
export const getWeatherByCity = async (city) => {
  const response = await api.get(
    `/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  return response.data;
};

// this function will give us 5 days forecast data

export const get5DayForecast = async (city) => {
  const response = await api.get(
    `/forecast?q=${city}&appid=${API_KEY}&units=metric` // iska matlab hai ke hum metric units (Celsius) mein temperature chahte hain
  );
  return response.data;
};

// ye function se mai coordinates ke through weather data fetch kar sakta hun
export const getWeatherByCoords = async (lat, lon) => {
  const response = await api.get(
    `/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  return response.data;
};

// ye function se mai coordinates ke through forecast data fetch kar sakta hun
export const getForecastByCoords = async (lat, lon) => {
  const response = await api.get(
    `/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  return response.data;
};
