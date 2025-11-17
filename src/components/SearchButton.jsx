import { React } from 'react';

export default function SearchButton({ onClick, mobile = false }) {
  return (
    <div className={mobile ? "self-center mt-auto mb-8 sm:hidden" : "hidden sm:flex items-center justify-center p-2 flex-1"}>
      <button 
        onClick={onClick}
        className="search-btn bg-red-400 text-white rounded-2xl font-montserrat flex py-2 items-center justify-center gap-2 w-32 h-10 cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" className="size-4 cursor-pointer">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
        </svg>
        search
      </button>
    </div>
  );
}