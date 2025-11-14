import { React, useState, useEffect } from 'react';

export default function Cards({ stay }) {
  const { superHost, type, beds, photo, title, rating } = stay;
  const [isVisible, setIsVisible] = useState(false); 

  useEffect(() => {
    setTimeout(() => {
      setIsVisible(true);
    }, 100);
  }, []);

  return (
    <div className={`card-container transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0"}`}>
      <div className="rounded-2xl overflow-hidden">
        <img 
          className="object-cover w-full h-52 sm:h-64 xl:h-96" 
          src={photo} 
          alt={title} 
        />
      </div>
      <div className="p-2">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            {superHost ? (
              <span className="border border-gray-800 dark:border-gray-200 rounded-2xl px-3 py-1 text-xs font-bold font-montserrat text-gray-800 dark:text-gray-100">
                SUPERHOST
              </span>
            ) : null}
            <span className="text-xs sm:text-base font-montserrat text-gray-500 dark:text-gray-200">
              {type}{beds !== null ? ` · ${beds} beds` : ""}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4 fill-red-500">
              <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
            </svg>
            <span className="text-xs sm:text-base font-montserrat text-gray-800 dark:text-gray-200">
              {rating}
            </span>
          </div>
        </div>
        <h3 className="font-semibold font-montserrat text-sm sm:text-base text-gray-800 dark:text-gray-200">
          {title}
        </h3>
      </div>
    </div>
  );
}