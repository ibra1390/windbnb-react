import { useState, useEffect } from 'react';
import useLocations from '../hooks/useLocations';
import useGuests from '../hooks/useGuests';
import LocationSearch from './LocationSearch';
import GuestsSelector from './GuestsSelector';
import SearchButton from './SearchButton';

export default function SearchModal({ onClose, onSearch, currentFilters }) {
  // Hooks
  const locations = useLocations();
  const guests = useGuests();
  const [showGuestsDropdown, setShowGuestsDropdown] = useState(false);

  // Initialize with current filters
  useEffect(() => {
    if (currentFilters.location) {
      locations.setSearchTerm(currentFilters.location);
    }
  }, [currentFilters.location]);

  // Handlers
  const closeModal = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSearch = () => {
    onSearch({
      location: locations.searchTerm,
      guests: guests.totalGuests
    });
  };

  const toggleGuestsDropdown = () => {
    setShowGuestsDropdown(!showGuestsDropdown);
    locations.setShowSuggestions(false);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest('#location-search') && !e.target.closest('#location-suggestions')) {
        locations.setShowSuggestions(false);
      }
      if (!e.target.closest('#select-guests') && !e.target.closest('#guests-dropdown')) {
        setShowGuestsDropdown(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <div id="modal" className="bg-black/50 inset-0 fixed z-50" onClick={closeModal}>
      <div className="bg-white dark:bg-slate-800 h-[80%] sm:h-[55%] w-full flex flex-col sm:p-10" onClick={(e) => e.stopPropagation()}>
        
        {/* Mobile header */}
        <div className="flex justify-between p-6 sm:hidden">
          <h3 className="font-bold text-xs font-montserrat text-gray-800 dark:text-gray-100">
            Edit your search
          </h3>
          <button onClick={onClose} className="font-bold text-xl text-gray-800 dark:text-gray-200 cursor-pointer">
            X
          </button>
        </div>

        {/* Search form */}
        <div className="border border-gray-200 flex flex-col sm:flex-row w-[90%] sm:w-[90%] rounded-2xl self-center shadow-sm sm:mt-10 relative">
          
          <LocationSearch {...locations} />
          <GuestsSelector 
            {...guests}
            showGuestsDropdown={showGuestsDropdown}
            toggleGuestsDropdown={toggleGuestsDropdown}
          />
          <SearchButton onClick={handleSearch} />

        </div>

        <SearchButton onClick={handleSearch} mobile={true} />
      </div>
    </div>
  );
}