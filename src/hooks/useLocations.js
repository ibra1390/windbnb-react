import { useState } from 'react';
import staysData from '../data/stays.json';

export default function useLocations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const availableLocations = [...new Set(staysData.map(({ city, country }) => `${city}, ${country}`))];
  
  const filteredLocations = availableLocations.filter(location =>
    location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLocationSelect = (location) => {
    setSearchTerm(location);
    setShowSuggestions(false);
  };

  return {
    searchTerm,
    setSearchTerm,
    filteredLocations,
    showSuggestions,
    setShowSuggestions,
    handleLocationSelect
  };
}