import { useState, useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import { CiSearch } from "react-icons/ci";

export default function SearchBar() {
  const { setCity } = useContext(WeatherContext);

  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (!input.trim()) return;
    setCity(input.trim());
    setInput("");
  };

  return (
    <div
      className="flex items-center 
      bg-white dark:bg-gray-700 
      text-gray-800 dark:text-gray-200 
      border border-gray-300 dark:border-gray-600
      px-3 sm:px-4 py-2 gap-2 sm:gap-3 rounded-full shadow-sm 
      transition-colors w-full md:max-w-md lg:max-w-sm"
    >
      <CiSearch className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 shrink-0" />

      <input
        type="text"
        placeholder="Search a city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        className="w-full bg-transparent focus:outline-none text-base sm:text-lg 
                   text-gray-900 dark:text-gray-200"
      />

      <button
        onClick={handleSearch}
        className="bg-green-500 dark:bg-green-600 
                   text-white px-3 sm:px-4 py-1 rounded-full text-sm sm:text-base
                   hover:bg-green-600 dark:hover:bg-green-700 transition shrink-0"
      >
        Search
      </button>
    </div>
  );
}
