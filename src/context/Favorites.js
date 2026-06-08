import React, { createContext, useContext, useState } from 'react';

const Favorites = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (restaurant) => {
    setFavorites(prev => {
      const already = prev.find(r => r.id === restaurant.id);
      if (already) {
        return prev.filter(r => r.id !== restaurant.id);
      } else {
        return [...prev, restaurant];
      }
    });
  };

  const isFavorite = (id) => favorites.some(r => r.id === id);

  return (
    <Favorites.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </Favorites.Provider>
  );
}

export function useFavorites() {
  return useContext(Favorites);
}