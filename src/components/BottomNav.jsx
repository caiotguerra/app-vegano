import React from 'react';
import { Home, Map, Search, Heart, User } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/map', icon: Map, label: 'Mapa' },
    { path: '/search', icon: Search, label: 'Buscar' },
    { path: '/saved', icon: Heart, label: 'Salvos' },
    { path: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
