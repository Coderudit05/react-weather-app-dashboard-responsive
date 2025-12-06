import { useContext, useEffect, useState } from "react";
import { WeatherContext } from "../context/WeatherContext";

export default function CurrentTimeCard() {
  const { city } = useContext(WeatherContext);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []); // yaha [] ensure karta hai ki effect sirf ek baar chale jab component mount ho matlab ke jab bhi page reload ho ya first time load ho

  // now format time and date
  const formattedTime = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });

  return (
    <div
      className="w-full lg:max-w-sm 
    bg-white dark:bg-gray-800 
    text-gray-900 dark:text-gray-200 
    rounded-xl shadow dark:shadow-gray-700 
    p-4 sm:p-6 transition-colors"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-gray-700 dark:text-gray-300">
        {city}
      </h2>

      <h1 className="text-5xl sm:text-6xl font-bold text-gray-800 dark:text-gray-100 mt-3 sm:mt-4">
        {formattedTime}
      </h1>

      <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg mt-2">
        {formattedDate}
      </p>
    </div>
  );
}
