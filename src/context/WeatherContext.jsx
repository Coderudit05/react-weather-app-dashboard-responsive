import { useState, createContext } from "react";
import { useEffect } from "react";
import {
  getWeatherByCity,
  get5DayForecast,
  getForecastByCoords,
  getWeatherByCoords,
} from "../api/weatherService";

export const WeatherContext = createContext(null);

export const WeatherProvider = ({ children }) => {
  const [city, setCity] = useState("Bhopal"); // default city
  const [weather, setWeather] = useState(null); // this state will hold current weather data
  const [hourly, setHourly] = useState([]); // this state will hold hourly forecast data
  const [daily, setDaily] = useState([]); // this state will hold daily forecast data
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getWeatherByCity(city);
        setWeather(data);

        const forecastData = await get5DayForecast(city);

        // daily forecast extract karna:
        const dailyList = forecastData.list.filter((item) =>
          item.dt_txt.includes("12:00:00")
        );

        // hourly forecast extract karna:
        setHourly(forecastData.list.slice(0, 5));

        setDaily(dailyList);
      } catch (err) {
        setError("City not found");
        setWeather(null);
        setHourly([]);
        setDaily([]);
      }

      setLoading(false);
    };

    fetchWeather();
  }, [city]);

  // here we will create another function to get weather by location
  const getWeatherByLocation = async (lat, lon) => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeatherByCoords(lat, lon);
      setWeather(data);

      const forecastData = await getForecastByCoords(lat, lon);

      // daily forecast extract karna:
      const dailyList = forecastData.list.filter(
        (item) => item.dt_txt.includes("12:00:00") // matlab ke ham 12 baje din ka data le rahe hain
      );

      setDaily(dailyList);

      setHourly(forecastData.list.slice(0, 5)); // pehle 5 items le rahe hain

      setCity(data.name); // city name update karna
    } catch (err) {
      setError("Unable to detect location");
    }

    setLoading(false);
  };
  const value = {
    city,
    setCity,
    weather,
    setWeather,
    hourly,
    setHourly,
    daily,
    setDaily,
    loading,
    setLoading,
    error,
    setError,
    getWeatherByLocation,
  };

  return (
    <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>
  );
};

export default WeatherProvider;
