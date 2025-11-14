import { useState, useEffect } from 'react';
import  useLocations  from '../hooks/useLocations';
import  useGuests  from '../hooks/useGuests';

export default function SearchModal({ onClose, onSearch, currentFilters }) {
  const {
    searchTerm,
    setSearchTerm,
    filteredLocations,
    showSuggestions,
    setShowSuggestions,
    handleLocationSelect
  } = useLocations();

  const {
    adultsCount,
    childrenCount,
    increaseAdults,
    decreaseAdults,
    increaseChildren,
    decreaseChildren,
    totalGuests
  } = useGuests();

  const [showGuestsDropdown, setShowGuestsDropdown] = useState(false);

  // Inicializar con los filtros actuales
  useEffect(() => {
    if (currentFilters.location) {
      setSearchTerm(currentFilters.location);
    }
  }, [currentFilters.location]);

  const handleSearch = () => {
    onSearch({
      location: searchTerm,
      guests: totalGuests
    });
  };

  const toggleGuestsDropdown = () => {
    setShowGuestsDropdown(!showGuestsDropdown);
    setShowSuggestions(false);
  };

  const handleOutsideClick = (e) => {
    if (!e.target.closest('#location-search') && !e.target.closest('#location-suggestions')) {
      setShowSuggestions(false);
    }
    if (!e.target.closest('#select-guests') && !e.target.closest('#guests-dropdown')) {
      setShowGuestsDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <div id="modal" className="bg-black/50 inset-0 fixed z-50">
      <div className="bg-white dark:bg-slate-800 h-[80%] sm:h-[55%] w-full flex flex-col sm:p-10">
        <div className="flex justify-between p-6 sm:hidden">
          <h3 className="font-bold text-xs font-montserrat text-gray-800 dark:text-gray-100">
            Edit your search
          </h3>
          <button 
            onClick={onClose}
            className="font-bold text-xl text-gray-800 dark:text-gray-200 cursor-pointer"
          >
            X
          </button>
        </div>

        {/* Searchbox - EXACTO como tu HTML */}
        <div className="border border-gray-200 flex flex-col sm:flex-row w-[90%] sm:w-[90%] rounded-2xl self-center shadow-sm sm:mt-10 relative">
          
          {/* Location - EXACTO */}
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
            
            {/* Suggestions container - EXACTO */}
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

          {/* Guests - EXACTO */}
          <div className="p-4 sm:border-r border-gray-200 flex-1 relative">
            <h3 className="text-[10px] sm:text-xs font-montserrat font-bold text-gray-600 dark:text-gray-200">
              GUESTS
            </h3>
            <div id="select-guests" className="cursor-pointer" onClick={toggleGuestsDropdown}>
              <p className={`text-sm font-montserrat ${totalGuests > 0 ? 'text-gray-800 dark:text-gray-200' : 'text-gray-400'}`}>
                {totalGuests === 0 ? 'Add guests' : totalGuests === 1 ? '1 guest' : `${totalGuests} guests`}
              </p>
            </div>
            
            {/* Guests dropdown - EXACTO */}
            {showGuestsDropdown && (
              <div id="guests-dropdown" className="absolute top-full left-0 right-0 bg-white dark:bg-slate-800 mt-2 z-20">
                {/* Adults - EXACTO */}
                <div className="flex flex-col mb-4 p-4 border-gray-100">
                  <div className="mb-3">
                    <h4 className="text-sm font-bold font-montserrat mb-2 dark:text-gray-100">Adults</h4>
                    <p className="text-xs text-gray-400 font-montserrat">Ages 13 or above</p>
                  </div>
                  <div className="flex items-center gap-5">
                    <button 
                      onClick={decreaseAdults}
                      className="border-2 border-gray-400 rounded-sm w-6 h-6 flex items-center justify-center text-gray-400 dark:text-slate-800 bg-gray-100 font-bold"
                    >
                      -
                    </button>
                    <span className="text-sm font-medium w-4 text-center dark:text-gray-100">
                      {adultsCount}
                    </span>
                    <button 
                      onClick={increaseAdults}
                      className="border-2 border-gray-400 rounded-sm w-6 h-6 flex items-center justify-center text-gray-400 dark:text-slate-800 bg-gray-100 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children - EXACTO */}
                <div className="flex flex-col p-4">
                  <div className="mb-3">
                    <h4 className="text-sm font-bold font-montserrat mb-2 dark:text-gray-100">Children</h4>
                    <p className="text-xs text-gray-400 font-montserrat">Ages 2-12</p>
                  </div>
                  <div className="flex items-center gap-5">
                    <button 
                      onClick={decreaseChildren}
                      className="border-2 border-gray-400 rounded-sm w-6 h-6 flex items-center justify-center text-gray-400 dark:text-slate-800 bg-gray-100 font-bold"
                    >
                      -
                    </button>
                    <span className="text-sm font-medium w-4 text-center dark:text-gray-100">
                      {childrenCount}
                    </span>
                    <button 
                      onClick={increaseChildren}
                      className="border-2 border-gray-400 rounded-sm w-6 h-6 flex items-center justify-center text-gray-400 dark:text-slate-800 bg-gray-100 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Search button desktop - EXACTO */}
          <div className="hidden sm:flex items-center justify-center p-2 flex-1">
            <button 
              onClick={handleSearch}
              className="search-btn bg-red-400 text-white rounded-2xl font-montserrat flex py-2 items-center justify-center gap-2 w-32 h-10 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" className="size-4 cursor-pointer">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              search
            </button>
          </div>
        </div>

        {/* Search button Mobile - EXACTO */}
        <div className="self-center mt-auto mb-8 sm:hidden">
          <button 
            onClick={handleSearch}
            className="search-btn bg-red-400 text-white rounded-2xl font-montserrat flex py-2 items-center justify-center gap-2 w-32 h-10 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" className="size-4 cursor-pointer">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            search
          </button>
        </div>
      </div>
    </div>
  );
}