import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <Search size={20} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Busque por nome ou bairro..."
          value={value}
          onChange={onChange}
        />
        <button className="filter-btn" aria-label="Filtro avançado">
          <SlidersHorizontal size={20} />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
