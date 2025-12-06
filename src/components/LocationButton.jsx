import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

export default function LocationButton() {
  const { getWeatherByLocation } = useContext(WeatherContext);

  const handleLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        getWeatherByLocation(latitude, longitude);
      },
      () => alert("Could not get location")
    );
  };

  return (
    <button
      onClick={handleLocation}
      className="w-full md:w-auto px-3 sm:px-4 py-2 text-sm sm:text-base
                 bg-green-500 dark:bg-green-600 
                 text-white rounded-full font-medium 
                 shadow dark:shadow-gray-700
                 hover:bg-green-600 dark:hover:bg-green-700 
                 transition whitespace-nowrap"
    >
      Current Location
    </button>
  );
}
