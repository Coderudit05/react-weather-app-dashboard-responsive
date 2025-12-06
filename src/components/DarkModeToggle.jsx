import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";

export default function DarkModeToggle() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 sm:px-3 sm:py-2 rounded-full bg-gray-200 dark:bg-gray-700 
                 text-gray-800 dark:text-gray-200 
                 shadow transition shrink-0"
    >
      {darkMode ? <FiSun size={20} className="w-5 h-5 sm:w-6 sm:h-6" /> : <FiMoon size={20} className="w-5 h-5 sm:w-6 sm:h-6" />}
    </button>
  );
}
