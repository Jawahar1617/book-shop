import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: '🏠', label: 'Home', section: null },
    { path: '/about', icon: '👥', label: 'About Us', section: null },
  ];

  const bookItems = [
    { path: '/publish', icon: '➕', label: 'Publish Book', section: 'BOOK MANAGEMENT' },
    { path: '/books', icon: '📖', label: 'View Books', section: null },
    { path: '/buy', icon: '🛒', label: 'Buy Books', section: null },
  ];

  const userItems = [
    { path: '/profile', icon: '👤', label: 'Profile', section: 'USER' },
  ];

  const allItems = [...navItems, ...bookItems, ...userItems];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo" onClick={() => navigate('/')}>
        <div className="logo-icon">
          <span>📚</span>
          <div className="logo-glow" />
        </div>
        <div className="logo-text">
          <span className="logo-title">Book Publishing</span>
          <span className="logo-sub">CMS</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {allItems.map((item, i) => (
          <React.Fragment key={item.path}>
            {item.section && (
              <div className="nav-section-label">{item.section}</div>
            )}
            <button
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {isActive(item.path) && <div className="nav-active-bar" />}
            </button>
          </React.Fragment>
        ))}
      </nav>

      {/* Bottom decoration */}
      <div className="sidebar-bottom">
        <div className="sidebar-book-deco">
          <div className="deco-book">
            <span>📗</span>
          </div>
          <div className="deco-glow" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;