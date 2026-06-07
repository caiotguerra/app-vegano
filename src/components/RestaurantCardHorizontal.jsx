import React from 'react';
import { Star, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantCardHorizontal = ({ data }) => {
  const navigate = useNavigate();

  return (
    <div className="card-horizontal" onClick={() => navigate(`/restaurant/${data.id}`)}>
      <div className="card-image-wrapper">
        <img src={data.image} alt={data.name} className="card-image" />
        
        {data.isHighlight && <div className="badge highlight">Destaque</div>}
        {data.isNew && <div className="badge new">Novo</div>}

        <button 
          className="favorite-btn" 
          onClick={(e) => { e.stopPropagation(); /* Toggle save logic */ }}
          aria-label="Salvar"
        >
          <Heart size={18} />
        </button>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{data.name}</h3>
        <div className="card-meta">
          <div className="rating">
            <Star size={14} />
            <span>{data.rating}</span>
          </div>
          <span>{data.neighborhood}</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCardHorizontal;
