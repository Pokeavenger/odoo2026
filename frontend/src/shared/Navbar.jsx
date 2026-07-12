import React from 'react';
import { useAuth } from '../features/auth/hook/useAuth.js';
import { toast } from 'react-toastify';
import { hasPermission } from './permissions.js';
import { useLocation } from 'react-router-dom';

export function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  const isTripsPage = location.pathname === '/trips';

  const handleActionClick = () => {
    if (isTripsPage) {
      // Dispatch custom event to trigger new trip creation mode
      const event = new CustomEvent('trigger-new-trip');
      window.dispatchEvent(event);
    } else {
      toast.info('Dispatch action triggered!');
    }
  };

  const isSettingsPage = location.pathname === '/settings';

  return (
    <nav className="navbar">
      <div className="navbar-search-container">
        <svg className="search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="18" height="18">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input 
          type="text" 
          placeholder={isSettingsPage ? "Search users by name or role..." : (isTripsPage ? "Search trips, vehicles, or drivers..." : "Search...")} 
          className="navbar-search-input" 
          onChange={(e) => window.dispatchEvent(new CustomEvent('navbar-search', { detail: e.target.value }))}
        />
      </div>

      <div className="navbar-right-section">
        {user && (
          <div className="navbar-user-profile">
            <span className="profile-name">{user.full_name}</span>
            <div className="profile-avatar" title={`Role: ${user.role_name}. Click to Logout.`} onClick={handleLogout}>
              {getInitials(user.full_name)}
            </div>
          </div>
        )}

        {user && (
          <button className="dispatch-btn" onClick={handleLogout}>
            Sign Out
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
