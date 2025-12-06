import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiFog } from "react-icons/wi";

export default function ForecastHourly() {
  const { hourly, loading, error } = useContext(WeatherContext);

  // Weather icons
  const getIcon = (id) => {
    if (id >= 200 && id < 600)
      return <WiRain className="text-blue-400 text-5xl" />;
    if (id >= 600 && id < 700)
      return <WiSnow className="text-gray-300 dark:text-gray-400 text-5xl" />;
    if (id === 800) return <WiDaySunny className="text-yellow-400 text-5xl" />;
    if (id > 800)
      return <WiCloud className="text-gray-500 dark:text-gray-300 text-5xl" />;
    return <WiFog className="text-gray-400 text-5xl" />;
  };

  // Loading state
  if (loading) {
    return (
      <div
        className="bg-white dark:bg-gray-800 
                      text-gray-800 dark:text-gray-200 
                      rounded-xl shadow dark:shadow-gray-700 
                      p-4 w-full transition-colors"
      >
        Loading hourly forecast...
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div
        className="bg-white dark:bg-gray-800 
                      text-red-600 dark:text-red-400 
                      rounded-xl shadow dark:shadow-gray-700 
                      p-4 w-full transition-colors"
      >
        Error loading hourly forecast
      </div>
    );
  }

  return (
    <div
      className="bg-white dark:bg-gray-800 
                 text-gray-900 dark:text-gray-200 
                 rounded-xl shadow dark:shadow-gray-700 
                 p-4 sm:p-6 w-full transition-colors"
    >
      <h2 className="text-lg sm:text-xl font-bold text-gray-700 dark:text-gray-300 mb-3 sm:mb-4">
        Hourly Forecast:
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {hourly.map((item) => {
          const date = new Date(item.dt_txt);
          const time = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <div
              key={item.dt}
              className="flex flex-col items-center 
                         bg-gray-50 dark:bg-gray-700 
                         text-gray-900 dark:text-gray-200
                         p-3 sm:p-4 rounded-xl shadow-sm 
                         transition-colors"
            >
              <p className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
                {time}
              </p>

              <div className="my-1">{getIcon(item.weather[0].id)}</div>

              <p className="mt-1 sm:mt-2 text-base sm:text-lg font-medium">
                {Math.round(item.main.temp)}°C
              </p>

              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                {item.wind.speed} m/s
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
