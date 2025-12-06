import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import { WiDaySunny, WiCloud, WiRain, WiSnow } from "react-icons/wi";

export default function ForecastDaily() {
  const { daily, loading } = useContext(WeatherContext);

  const getIcon = (id) => {
    if (id >= 200 && id < 600)
      return <WiRain className="text-blue-400 text-3xl" />;
    if (id >= 600 && id < 700)
      return <WiSnow className="text-gray-300 dark:text-gray-400 text-3xl" />;
    if (id === 800) return <WiDaySunny className="text-yellow-500 text-3xl" />;
    if (id > 800)
      return <WiCloud className="text-gray-500 dark:text-gray-300 text-3xl" />;
  };

  if (loading) {
    return (
      <div
        className="bg-white dark:bg-gray-800 
                      text-gray-800 dark:text-gray-200 
                      rounded-xl shadow dark:shadow-gray-700 p-4"
      >
        Loading daily forecast...
      </div>
    );
  }

  return (
    <div
      className="bg-white dark:bg-gray-800 
                    text-gray-900 dark:text-gray-200 
                    w-full rounded-xl shadow dark:shadow-gray-700 p-4 sm:p-6 transition-colors"
    >
      <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-gray-700 dark:text-gray-300">
        5 Days Forecast:
      </h2>

      <div className="flex flex-col gap-3 sm:gap-4">
        {daily.map((day) => {
          const date = new Date(day.dt_txt);
          const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
          const monthDay = date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
          });

          return (
            <div
              key={day.dt}
              className="flex items-center justify-between 
                         bg-gray-50 dark:bg-gray-700 
                         text-gray-900 dark:text-gray-200
                         rounded-xl p-3 sm:p-4 md:p-6 shadow-sm transition-colors"
            >
              <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                {getIcon(day.weather[0].id)}
                <p className="text-base sm:text-lg font-medium">
                  {Math.round(day.main.temp)}°C
                </p>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
                {dayName}, {monthDay}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
