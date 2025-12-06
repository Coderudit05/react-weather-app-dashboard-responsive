import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from "react-icons/wi";

export default function WeatherCard() {
  const { weather, loading, error } = useContext(WeatherContext);

  const getIcon = (id) => {
    if (id >= 200 && id < 300)
      return <WiThunderstorm className="text-yellow-400 text-7xl" />;
    if (id >= 300 && id < 600)
      return <WiRain className="text-blue-400 text-7xl" />;
    if (id >= 600 && id < 700)
      return <WiSnow className="text-gray-300 dark:text-gray-400 text-7xl" />;
    if (id >= 700 && id < 800)
      return <WiCloud className="text-gray-400 dark:text-gray-300 text-7xl" />;
    if (id === 800)
      return <WiDaySunny className="text-yellow-500 text-7xl" />;
    if (id > 800)
      return <WiCloud className="text-gray-500 dark:text-gray-300 text-7xl" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-64 
      bg-white dark:bg-gray-800 
      text-gray-600 dark:text-gray-300 
      rounded-xl shadow dark:shadow-gray-700">
        Loading weather...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center w-full h-64 
      bg-white dark:bg-gray-800 
      text-red-500 dark:text-red-400 
      rounded-xl shadow dark:shadow-gray-700">
        {error}
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="flex items-center justify-center w-full h-64 
      bg-white dark:bg-gray-800 
      text-gray-600 dark:text-gray-300 
      rounded-xl shadow dark:shadow-gray-700">
        Search for a city...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:gap-4 w-full 
      bg-white dark:bg-gray-800 
      text-gray-900 dark:text-gray-200 
      p-4 sm:p-6 rounded-xl shadow dark:shadow-gray-700 
      transition-colors">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-700 dark:text-gray-100">
            {Math.round(weather.main.temp)}°C
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg md:text-xl capitalize">
            {weather.weather[0].description}
          </p>
        </div>

        <div className="hidden sm:block">{getIcon(weather.weather[0].id)}</div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 text-gray-700 dark:text-gray-300 text-sm sm:text-base md:text-lg">
        <p><span className="font-semibold">Feels Like:</span> {Math.round(weather.main.feels_like)}°C</p>
        <p><span className="font-semibold">Humidity:</span> {weather.main.humidity}%</p>
        <p><span className="font-semibold">Wind Speed:</span> {weather.wind.speed} m/s</p>
        <p><span className="font-semibold">Pressure:</span> {weather.main.pressure} hPa</p>
        <p><span className="font-semibold">Min Temp:</span> {Math.round(weather.main.temp_min)}°C</p>
        <p><span className="font-semibold">Max Temp:</span> {Math.round(weather.main.temp_max)}°C</p>
      </div>
    </div>
  );
}
