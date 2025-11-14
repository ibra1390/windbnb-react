import { React, useState } from 'react';

export default function useGuests() {
  const [adultsCount, setAdultsCount] = useState(0);
  const [childrenCount, setChildrenCount] = useState(0);

  const totalGuests = adultsCount + childrenCount;

  const increaseAdults = () => {
    setAdultsCount(adultsCount + 1);
  };

  const decreaseAdults = () => {
    if (adultsCount > 0) {
      setAdultsCount(adultsCount - 1);
    }
  };

  const increaseChildren = () => {
    setChildrenCount(childrenCount + 1);
  };

  const decreaseChildren = () => {
    if (childrenCount > 0) {
      setChildrenCount(childrenCount - 1);
    }
  };

  // Display text in searchbar and modal dropdown
  const guestsText = adultsCount + childrenCount === 0 
    ? "Add guests" 
    : adultsCount + childrenCount === 1 
      ? "1 guest" 
      : `${adultsCount + childrenCount} guests`;

  return {
    adultsCount,
    childrenCount,
    totalGuests,
    increaseAdults,
    decreaseAdults,
    increaseChildren,
    decreaseChildren,
    guestsText,
  };
}