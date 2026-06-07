import React from 'react';
import MapPlaceholder from '../components/MapPlaceholder';
import { List } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MapView = () => {
  const navigate = useNavigate();

  return (
    <div className="page-content" style={{ paddingBottom: '80px', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '1rem 1.25rem', background: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Mapa de Restaurantes</h2>
        <button 
          onClick={() => navigate('/')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-primary)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', fontWeight: 600 }}
        >
          <List size={18} /> Ver Lista
        </button>
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <MapPlaceholder onPinClick={() => navigate('/restaurant/1')} />
      </div>
    </div>
  );
};

export default MapView;
