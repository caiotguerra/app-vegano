import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantCardVertical = ({ data }) => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="card-vertical" onClick={() => navigate(`/restaurant/${data.id}`)}>
      <img src={data.image} alt={data.name} className="card-thumbnail" />
      
      <div className="card-vertical-info">
        <div className="card-vertical-header">
          <div>
            <h3 className="card-title" style={{ fontSize: '1rem', marginBottom: '0.1rem' }}>{data.name}</h3>
            <p className="cuisine-type">{data.cuisine}</p>
          </div>
          <button 
            className={`favorite-btn ${isSaved ? 'saved' : ''}`} 
            style={{ position: 'relative', top: 0, right: 0, background: 'transparent', boxShadow: 'none' }}
            onClick={(e) => { e.stopPropagation(); setIsSaved(!isSaved); }}
            aria-label="Salvar"
          >
            <Heart size={20} />
          </button>
        </div>

        <div className="card-vertical-footer">
          <div className="rating">
            <Star size={14} />
            <span>{data.rating}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span className={`status-dot ${data.isOpen ? 'open' : 'closed'}`}></span>
            {data.isOpen ? 'Aberto' : 'Fechado'}
          </div>
          <div>{data.distance} • {data.time}</div>
        </div>
        
        {!data.isOpen && (
          <div style={{ fontSize: '0.7rem', color: 'var(--color-status-closed)', marginTop: '0.25rem', fontWeight: 600 }}>
            Abre às 18:00
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantCardVertical;
