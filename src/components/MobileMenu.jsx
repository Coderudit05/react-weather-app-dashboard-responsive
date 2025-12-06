import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import DarkModeToggle from "./DarkModeToggle";
import LocationButton from "./LocationButton";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger Menu Button - Only visible on mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 rounded-full bg-gray-200 dark:bg-gray-700 
                   text-gray-800 dark:text-gray-200 shadow transition"
      >
        {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
      </button>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-64 
                    bg-white dark:bg-gray-800 
                    shadow-2xl z-50 
                    transform transition-transform duration-300 ease-in-out
                    md:hidden
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col gap-6 p-6">
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="self-end p-2 rounded-full bg-gray-200 dark:bg-gray-700 
                       text-gray-800 dark:text-gray-200 shadow transition"
          >
            <HiX size={24} />
          </button>

          {/* Menu Title */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 border-b border-gray-300 dark:border-gray-600 pb-4">
            Menu
          </h2>

          {/* Menu Items */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Dark Mode
              </span>
              <DarkModeToggle />
            </div>

            <div className="pt-4 border-t border-gray-300 dark:border-gray-600">
              <LocationButton />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
