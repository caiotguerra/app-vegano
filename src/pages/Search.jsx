import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import RestaurantCardVertical from '../components/RestaurantCardVertical';
import { mockRestaurants } from '../data/mockData';

const Search = () => {
  const [query, setQuery] = useState('');

  const filtered = mockRestaurants.filter(r => 
    r.name.toLowerCase().includes(query.toLowerCase()) || 
    r.neighborhood.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page-content">
      <div style={{ paddingTop: '1rem' }}>
        <SearchBar value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <FilterBar />

      <div className="vertical-list">
        {filtered.length > 0 ? (
          filtered.map(restaurant => (
            <RestaurantCardVertical key={restaurant.id} data={restaurant} />
          ))
        ) : (
          <div className="empty-state">
            <p>Nenhum restaurante encontrado para "{query}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
