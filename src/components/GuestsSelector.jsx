import { React } from 'react';

export default function GuestsSelector({ 
  totalGuests, 
  showGuestsDropdown, 
  toggleGuestsDropdown,
  adultsCount,
  childrenCount,
  increaseAdults,
  decreaseAdults,
  increaseChildren,
  decreaseChildren
}) {
  return (
    <div className="p-4 sm:border-r border-gray-200 flex-1 relative">
      <h3 className="text-[10px] sm:text-xs font-montserrat font-bold text-gray-600 dark:text-gray-200">
        GUESTS
      </h3>
      <div id="select-guests" className="cursor-pointer" onClick={toggleGuestsDropdown}>
        <p className={`text-sm font-montserrat ${totalGuests > 0 ? 'text-gray-800 dark:text-gray-200' : 'text-gray-400'}`}>
          {totalGuests === 0 ? 'Add guests' : totalGuests === 1 ? '1 guest' : `${totalGuests} guests`}
        </p>
      </div>
      
      {showGuestsDropdown && (
        <div id="guests-dropdown" className="absolute top-full left-0 right-0 bg-white dark:bg-slate-800 mt-2 z-20">
          {/* Adults counter */}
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

          {/* Children counter */}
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
  );
}