import React from 'react'
import DarkModeToggle from './DarkMode';

export default function Header({ onSearchClick, filters }) {
  const locationText = filters.location ? filters.location : "Add location";
  
  const guestsText = filters.guests === 0 
    ? "Add guests" 
    : filters.guests === 1 
      ? "1 guest" 
      : `${filters.guests} guests`;
      
  return (
    <header className="flex flex-col sm:justify-between sm:flex-row p-4 gap-4">
      <div className="sm:flex-1">
        <img 
          src="/images/logo-f7862584.svg" 
          className="p-4 md:h-16" 
          alt="windbnb logo" 
        />
      </div>
      
      {/* Search Bar */}
      <div className="flex justify-center sm:pr-4">
        <div 
          className="flex mt-2 border border-gray-200 shadow-sm rounded-2xl w-[90%] sm:w-75 cursor-pointer bg-white dark:bg-slate-800"
          onClick={onSearchClick}
        >
          {/* Location Section */}
          <div className="flex-1 border-r border-gray-200 flex items-center justify-center py-3">
            <p className={`text-xs text-center font-montserrat ${
              filters.location ? 'text-gray-800 dark:text-gray-200' : 'text-gray-400'
            }`}>
              {locationText}
            </p>
          </div>
          
          {/* Guests Section */}
          <div className="flex-1 border-r border-gray-200 flex items-center justify-center py-3">
            <p className={`text-xs text-center font-montserrat ${
              filters.guests > 0 ? 'text-gray-800 dark:text-gray-200' : 'text-gray-400'
            }`}>
              {guestsText}
            </p>
          </div>
          
          {/* Search Icon */}
          <div className="flex items-center justify-center p-3">
            <button className="p-1 cursor-pointer">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth="3" 
                stroke="currentColor" 
                className="size-4 stroke-red-400 cursor-pointer"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" 
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <DarkModeToggle />
    </header>
  );
}

