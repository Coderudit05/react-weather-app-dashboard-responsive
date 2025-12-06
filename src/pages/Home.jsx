import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import CurrentTimeCard from "../components/CurrentTimeCard";
import ForecastDaily from "../components/ForecastDaily";
import ForecastHourly from "../components/ForecastHourly";
import DarkModeToggle from "../components/DarkModeToggle";
import LocationButton from "../components/LocationButton";
import MobileMenu from "../components/MobileMenu";

export default function Home() {
  return (
    <div
      className="p-4 sm:p-6 md:p-8 w-full min-h-screen 
     bg-gray-200 dark:bg-gray-900 
     text-gray-900 dark:text-gray-200
     flex flex-col gap-4 sm:gap-6 transition-colors duration-300"
    >
      {/* Top Row */}
      <div className="flex justify-between items-center gap-3">
        {/* Mobile: Hamburger Menu + Search */}
        <div className="flex md:hidden items-center gap-3 w-full">
          <MobileMenu />
          <div className="flex-1">
            <SearchBar />
          </div>
        </div>

        {/* Desktop: All buttons visible */}
        <div className="hidden md:flex justify-between items-center gap-4 w-full">
          <DarkModeToggle />
          <SearchBar />
          <LocationButton />
        </div>
      </div>

      {/* Middle Row */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
        <CurrentTimeCard />
        <WeatherCard />
      </div>

      {/* Bottom Row */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
        <ForecastDaily />
        <ForecastHourly />
      </div>
    </div>
  );
}
