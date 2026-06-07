import React, { useState } from 'react';
import { mockCategories } from '../data/mockData';

const FilterBar = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');

  return (
    <div className="categories-scroll">
      {mockCategories.map((category) => (
        <button
          key={category}
          className={`category-chip ${activeCategory === category ? 'active' : ''}`}
          onClick={() => setActiveCategory(category)}
        >
          {category}
        </button>
      ))}
      <button className="category-chip" style={{ borderStyle: 'dashed' }}>
        + Aberto Agora
      </button>
    </div>
  );
};

export default FilterBar;
