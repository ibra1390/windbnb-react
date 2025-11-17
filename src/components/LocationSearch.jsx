import { React } from 'react';

export default function LocationSearch({ 
  searchTerm, 
  setSearchTerm, 
  filteredLocations, 
  showSuggestions, 
  setShowSuggestions,
  handleLocationSelect 
}) {
  return (
    <div className="p-4 border-b sm:border-b-0 sm:border-r border-gray-200 relative flex-1">
      <h3 className="text-[10px] sm:text-xs font-montserrat font-bold text-gray-600 dark:text-gray-200">
        LOCATION
      </h3>
      <input 
        type="text"
        id="location-search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        placeholder="Add location"
        className="w-full text-sm font-montserrat outline-none placeholder-gray-400 dark:text-white dark:bg-slate-800"
      />
      
      {showSuggestions && (
        <div id="location-suggestions" className="absolute top-full left-0 right-0 bg-white dark:bg-slate-800 mt-2 z-10">
          {filteredLocations.length === 0 ? (
            <div className="p-4 text-center text-gray-500 dark:text-white text-sm font-montserrat">
              No locations found
            </div>
          ) : (
            filteredLocations.map(location => (
              <div
                key={location}
                className="flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 location-suggestion"
                onClick={() => handleLocationSelect(location)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-gray-500 dark:text-gray-200">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                <span className="text-sm font-montserrat text-gray-500 dark:text-gray-100">
                  {location}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}