import React from 'react';
import RestaurantCardVertical from '../components/RestaurantCardVertical';
import { mockRestaurants } from '../data/mockData';

const Saved = () => {
  // Simulate saved restaurants
  const savedRestaurants = mockRestaurants.slice(0, 2);

  return (
    <div className="page-content">
      <div className="section-title" style={{ paddingBottom: '1rem' }}>
        <h2>Restaurantes Salvos</h2>
      </div>
      
      <div className="vertical-list">
        {savedRestaurants.length > 0 ? (
          savedRestaurants.map(restaurant => (
            <RestaurantCardVertical key={restaurant.id} data={restaurant} />
          ))
        ) : (
          <div className="empty-state">
            <p>Você ainda não salvou nenhum restaurante.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Saved;
