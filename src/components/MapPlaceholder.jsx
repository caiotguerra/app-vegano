import React from 'react';
import { LocateFixed } from 'lucide-react';

const MapPlaceholder = ({ onPinClick }) => {
  return (
    <div className="map-container">
      <div className="map-ui-overlay">
        <div className="map-badge">5 restaurantes próximos</div>
      </div>

      {/* User Pin */}
      <div className="map-pin" style={{ top: '50%', left: '50%' }}>
        <div className="pin-icon user">
          <span style={{ fontSize: '10px', fontWeight: 'bold' }}>Você</span>
        </div>
        <div className="pin-tail user"></div>
      </div>

      {/* Restaurant Pin 1 */}
      <div className="map-pin" style={{ top: '40%', left: '30%' }} onClick={onPinClick}>
        <div className="pin-icon">
          <span role="img" aria-label="leaf">🥗</span>
        </div>
        <div className="pin-tail"></div>
      </div>

      {/* Restaurant Pin 2 */}
      <div className="map-pin" style={{ top: '65%', left: '60%' }} onClick={onPinClick}>
        <div className="pin-icon">
          <span role="img" aria-label="pizza">🍕</span>
        </div>
        <div className="pin-tail"></div>
      </div>

      {/* Restaurant Pin 3 */}
      <div className="map-pin" style={{ top: '30%', left: '70%' }} onClick={onPinClick}>
        <div className="pin-icon">
          <span role="img" aria-label="burger">🍔</span>
        </div>
        <div className="pin-tail"></div>
      </div>

      <button className="center-map-btn" aria-label="Centralizar mapa">
        <LocateFixed size={24} />
      </button>
    </div>
  );
};

export default MapPlaceholder;
