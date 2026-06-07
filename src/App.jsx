import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Search from './pages/Search';
import MapView from './pages/MapView';
import Saved from './pages/Saved';
import Profile from './pages/Profile';
import RestaurantDetails from './pages/RestaurantDetails';

// Layout wrapper to conditionally show BottomNav
const AppLayout = ({ children }) => {
  const location = useLocation();
  // Don't show bottom nav on details page or fullscreen map (optional, but let's keep it simple)
  const hideNavRoutes = ['/restaurant'];
  const showNav = !hideNavRoutes.some(route => location.pathname.startsWith(route));

  return (
    <div className="app-container">
      {children}
      {showNav && <BottomNav />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/restaurant/:id" element={<RestaurantDetails />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
