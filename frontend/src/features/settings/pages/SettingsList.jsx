import React, { useState, useEffect } from 'react';
import api from '../../../shared/services/api.js';
import { toast } from 'react-toastify';
import '../../reports/pages/reports.scss'; // Reuse reports styling for stats cards

export function SettingsList() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const response = await api.get('/api/auth/users');
        setUsers(response.data || []);
      } catch (err) {
        toast.error('Failed to load registered system users');
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();

    // Listen to top Navbar search input
    const handleNavbarSearch = (e) => {
      setSearchQuery(e.detail || '');
    };
    window.addEventListener('navbar-search', handleNavbarSearch);
    return () => {
      window.removeEventListener('navbar-search', handleNavbarSearch);
    };
  }, []);

  // Filter users by both Name and Role
  const filteredUsers = users.filter((u) => {
    const q = searchQuery.toLowerCase();
    const nameMatch = u.full_name?.toLowerCase().includes(q);
    const roleMatch = u.role_name?.toLowerCase().includes(q);
    return nameMatch || roleMatch;
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const dateObj = new Date(dateStr);
    if (isNaN(dateObj.getTime())) return '—';
    return dateObj.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Group user role statistics
  const totalUsers = users.length;
  const countRole = (role) => users.filter(u => u.role_name?.toLowerCase() === role.toLowerCase()).length;

  return (
    <div className="reports-page-container">
      {/* Title Header Section */}
      <div className="reports-header-row">
        <div className="title-section">
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>TRANSITOPS &gt; SYSTEM SETTINGS</span>
          <h1 style={{ marginTop: '4px' }}>Settings</h1>
        </div>
      </div>

      {/* User Statistics Grid (styled like KPI cards) */}
      <div className="reports-kpis-grid">
        <div className="kpi-metric-card kpi-blue">
          <span className="kpi-title">TOTAL USERS</span>
          <div className="kpi-value-row">
            <span className="value">{totalUsers}</span>
          </div>
          <span className="kpi-formula-label">Registered platform accounts</span>
        </div>

        <div className="kpi-metric-card kpi-purple">
          <span className="kpi-title">FLEET MANAGERS</span>
          <div className="kpi-value-row">
            <span className="value">{countRole('Fleet Manager')}</span>
          </div>
          <span className="kpi-formula-label">Full administrative access</span>
        </div>

        <div className="kpi-metric-card kpi-orange">
          <span className="kpi-title">DRIVERS</span>
          <div className="kpi-value-row">
            <span className="value">{countRole('Driver')}</span>
          </div>
          <span className="kpi-formula-label">Operational duty personnel</span>
        </div>

        <div className="kpi-metric-card kpi-indigo">
          <span className="kpi-title">SAFETY &amp; ANALYST</span>
          <div className="kpi-value-row">
            <span className="value">{countRole('Safety Officer') + countRole('Financial Analyst')}</span>
          </div>
          <span className="kpi-formula-label">Auditing &amp; budget planners</span>
        </div>
      </div>

      {/* Users List Table Card */}
      <div className="efficiency-log-card" style={{ marginTop: '8px' }}>
        <div className="card-header-row">
          <h3>Registered System Users Registry</h3>
          {searchQuery && (
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Showing {filteredUsers.length} of {totalUsers} users
            </span>
          )}
        </div>
        
        {loading ? (
          <div className="loading-spinner">Loading users registry...</div>
        ) : (
          <table className="efficiency-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email Address</th>
                <th>Assigned Role</th>
                <th>Created At</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u) => (
                  <tr key={u.user_id}>
                    <td className="vehicle-id-col">
                      {u.full_name}
                    </td>
                    <td>
                      {u.email}
                    </td>
                    <td className="efficiency-num-col" style={{ color: '#60a5fa' }}>
                      {u.role_name}
                    </td>
                    <td>
                      {formatDate(u.created_at)}
                    </td>
                    <td>
                      <span className={`status-badge ${u.is_active ? 'badge-optimal' : ''}`}>
                        {u.is_active ? 'ACTIVE' : 'DEACTIVATED'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-row">
                    No users matching search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default SettingsList;
