import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Navbar.css';

const Navbar = ({ title = '' }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, msg: 'Your book "The Lost Kingdom" got 10 new views', time: '2m ago', icon: '👁' },
    { id: 2, msg: 'New sale: "Beyond the Stars" sold', time: '1h ago', icon: '💰' },
    { id: 3, msg: 'Review received on "The Silent Shadow"', time: '3h ago', icon: '⭐' },
  ];

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
    setShowDropdown(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/buy?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="navbar">
      {/* Search */}
      <form className="search-bar" onSubmit={handleSearch}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search books, author..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </form>

      <div className="navbar-actions">
        {/* Notifications */}
        <div className="notif-wrapper">
          <button
            className="notif-btn"
            onClick={() => { setShowNotifications(!showNotifications); setShowDropdown(false); }}
          >
            🔔
            <span className="notif-badge">3</span>
          </button>

          {showNotifications && (
            <div className="notif-dropdown animate-scale-in">
              <div className="notif-header">Notifications</div>
              {notifications.map(n => (
                <div key={n.id} className="notif-item">
                  <span className="notif-item-icon">{n.icon}</span>
                  <div className="notif-item-content">
                    <p>{n.msg}</p>
                    <span>{n.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Fullscreen */}
        <button
          className="icon-btn"
          onClick={() => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()}
          title="Fullscreen"
        >
          ⛶
        </button>

        {/* User Profile Dropdown */}
        <div className="user-menu-wrapper">
          <button
            className="user-btn"
            onClick={() => { setShowDropdown(!showDropdown); setShowNotifications(false); }}
          >
            <div className="user-avatar">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} />
              ) : (
                <span>{user?.name?.charAt(0)?.toUpperCase() || 'U'}</span>
              )}
            </div>
            <span className="user-name">{user?.name?.split(' ')[0] || 'User'}</span>
            <span className="dropdown-arrow">{showDropdown ? '▲' : '▼'}</span>
          </button>

          {showDropdown && (
            <div className="user-dropdown animate-scale-in">
              <button className="dropdown-item" onClick={() => { navigate('/profile'); setShowDropdown(false); }}>
                <span>👤</span> Edit Profile
              </button>
              <div className="dropdown-divider" />
              <button className="dropdown-item logout" onClick={handleLogout}>
                <span>🚪</span> Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Close dropdowns on outside click */}
      {(showDropdown || showNotifications) && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 90 }}
          onClick={() => { setShowDropdown(false); setShowNotifications(false); }}
        />
      )}
    </header>
  );
};

export default Navbar;