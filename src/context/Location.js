import React, { createContext, useContext, useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { calcularDistancia, calcularTempo } from '../data/mockData';

const LocationContext = createContext();

export function LocationProvider({ children }) {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permissão de localização negada.');
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
    })();
  }, []);

  const getRestaurantsWithDistance = (restaurants) => {
    if (!location) return restaurants;
    return restaurants.map(r => {
      const dist = calcularDistancia(
        location.latitude,
        location.longitude,
        r.coordinates.lat,
        r.coordinates.lng
      );
      return {
        ...r,
        distance: dist,
        time: calcularTempo(dist),
      };
    });
  };

  return (
    <LocationContext.Provider value={{ location, errorMsg, getRestaurantsWithDistance }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}