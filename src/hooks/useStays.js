import { React, useState, useEffect } from 'react';
import staysData from '../data/stays.json';

export default function useStays(filters) {
  const [stays, setStays] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const filterStays = async () => {
      setLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      let results = staysData;

      if (filters.location) {
        results = results.filter(({ city, country }) => 
          `${city}, ${country}`.toLowerCase().includes(filters.location.toLowerCase())
        );
      }
      
      if (filters.guests > 0) {
        results = results.filter(({ maxGuests }) => maxGuests >= filters.guests);
      }

      setStays(results);
      setLoading(false);
    };

    filterStays();
  }, [filters]); 

  return { stays, loading };
}