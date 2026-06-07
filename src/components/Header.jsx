import React, { useState } from 'react';
import { MapPin, Bell, ChevronDown } from 'lucide-react';

const Header = () => {
  const [location, setLocation] = useState('Rio de Janeiro');

  return (
    <header className="header">
      <div className="location-selector">
        <span className="location-label">Entregar em</span>
        <div className="location-current">
          <MapPin size={18} />
          <span>{location}</span>
          <ChevronDown size={16} className="text-muted" />
        </div>
      </div>
      <button className="notification-btn" aria-label="Notificações">
        <Bell size={20} className="text-muted" />
        <span className="notification-badge">2</span>
      </button>
    </header>
  );
};

export default Header;
