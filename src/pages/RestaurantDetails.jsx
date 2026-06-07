import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Share2, MapPin, Clock, Star } from 'lucide-react';
import { mockRestaurants, mockMenu } from '../data/mockData';

const RestaurantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const restaurant = mockRestaurants.find(r => r.id === parseInt(id)) || mockRestaurants[0];

  return (
    <div className="page-content" style={{ paddingBottom: '0' }}>
      <div className="detail-header">
        <img src={restaurant.image} alt={restaurant.name} className="detail-cover" />
        <div className="detail-nav">
          <button className="icon-btn" onClick={() => navigate(-1)}>
            <ChevronLeft size={24} />
          </button>
          <button className="icon-btn">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      <div className="detail-content">
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{restaurant.name}</h1>
        <p className="cuisine-type" style={{ fontSize: '1rem', marginBottom: '1rem' }}>{restaurant.cuisine}</p>
        
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Star size={18} fill="var(--color-secondary)" color="var(--color-secondary)" />
            <span className="font-semibold">{restaurant.rating} (500+)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={18} className="text-muted" />
            <span className="text-muted">{restaurant.distance} • {restaurant.time}</span>
          </div>
        </div>

        <p className="text-muted" style={{ lineHeight: '1.5', marginBottom: '1.5rem' }}>
          {restaurant.description}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', background: 'white', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
            <MapPin size={20} className="text-muted" style={{ marginTop: '0.2rem' }} />
            <div>
              <p className="font-semibold">{restaurant.address}</p>
              <button style={{ color: 'var(--color-primary)', background: 'none', border: 'none', fontWeight: 600, marginTop: '0.5rem', padding: 0, cursor: 'pointer' }}>
                Ver rota no mapa nativo
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Clock size={20} className="text-muted" />
            <div>
              <span className={`status-dot ${restaurant.isOpen ? 'open' : 'closed'}`}></span>
              <span className="font-semibold">{restaurant.isOpen ? 'Aberto agora' : 'Fechado'}</span>
              <span className="text-muted"> • Fecha às {restaurant.closesAt}</span>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <h2>Cardápio</h2>
        {mockMenu.map((section, idx) => (
          <div key={idx} style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', padding: '1rem 0', borderBottom: '1px solid var(--color-border)' }}>{section.category}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              {section.items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.name}</h4>
                    <p className="text-muted text-sm" style={{ marginBottom: '0.5rem', lineHeight: '1.4' }}>{item.desc}</p>
                    <p className="font-semibold" style={{ color: 'var(--color-primary)' }}>{item.price}</p>
                  </div>
                  <img src={item.image} alt={item.name} style={{ width: '90px', height: '90px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantDetails;
