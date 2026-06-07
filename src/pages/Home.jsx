import React from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import RestaurantCardHorizontal from '../components/RestaurantCardHorizontal';
import RestaurantCardVertical from '../components/RestaurantCardVertical';
import { mockRestaurants } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const highlights = mockRestaurants.filter(r => r.isHighlight);

  return (
    <div className="page-content">
      <Header />
      
      <div onClick={() => navigate('/search')}>
        <SearchBar value="" onChange={() => {}} />
      </div>
      
      <FilterBar />

      <section>
        <div className="section-title">
          <h2>Destaques da cidade</h2>
          <button className="see-all-btn">Ver todos</button>
        </div>
        <div className="horizontal-scroll">
          {highlights.map(restaurant => (
            <RestaurantCardHorizontal key={restaurant.id} data={restaurant} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-title">
          <h2>Próximos a você</h2>
          <button className="see-all-btn" onClick={() => navigate('/map')}>Ver mapa</button>
        </div>
        <div className="vertical-list">
          {mockRestaurants.map(restaurant => (
            <RestaurantCardVertical key={restaurant.id} data={restaurant} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
