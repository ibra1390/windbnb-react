// App.jsx
import { useState } from 'react';
import Header from './components/Header';
import Cards from './components/Cards';
import SearchModal from './components/SearchModal';
import Spinner from './components/Spinner';
import useStays from './hooks/useStays';

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState({location: '', guests: 0});
  const { stays, loading } = useStays(filters);

  const handleSearchClick = () => {
    setShowModal(true);
  };

  const handleSearch = (newFilters) => {
    setFilters(newFilters);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-800">
      <Header 
        onSearchClick={handleSearchClick}
        filters={filters}
      />

      <main className="flex flex-col p-5 sm:m-5 lg:m-6 xl:m-7">
        <div className="flex justify-between">
          <h2 className="text-2xl font-bold font-montserrat text-gray-800 dark:text-gray-100">
            {filters.location ? `Stays in ${filters.location.split(',')[0]}` : 'Stays in Finland'}
          </h2>
          <p className="mt-2 text-gray-800 font-montserrat text-sm md:text-base dark:text-gray-100">
            {stays?.length || 0}+ stays
          </p>
        </div>
        
        {loading ? (
          // Loading state
          <Spinner />
        ) : stays?.length === 0 ? (

          //No results found
          <div className="col-span-full text-center py-20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400 dark:text-gray-100 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="text-2xl font-bold font-montserrat text-gray-800 dark:text-gray-200 mb-3">No stays found</h3>
            <p className="text-gray-500 dark:text-gray-300 font-montserrat text-lg">Try adjusting your search filters</p>
          </div>
        ) : (
          // Results display
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
            {stays?.map((stay, index) => (
              <Cards key={`${stay.title}-${index}`} stay={stay} />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <SearchModal 
          onClose={() => setShowModal(false)}
          onSearch={handleSearch}
          currentFilters={filters}
        />
      )}
    </div>
  );
}