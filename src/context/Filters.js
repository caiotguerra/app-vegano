import React, { createContext, useContext, useState } from 'react';

const FiltersContext = createContext();

export function FiltersProvider({ children }) {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [openNow, setOpenNow] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [maxDistance, setMaxDistance] = useState(null);

  const resetFilters = () => {
    setActiveCategory('Todos');
    setOpenNow(false);
    setMinRating(0);
    setMaxDistance(null);
  };

  return (
    <FiltersContext.Provider value={{
      activeCategory, setActiveCategory,
      openNow, setOpenNow,
      minRating, setMinRating,
      maxDistance, setMaxDistance,
      resetFilters,
    }}>
      {children}
    </FiltersContext.Provider>
  );
}

export function useFilters() {
  return useContext(FiltersContext);
}