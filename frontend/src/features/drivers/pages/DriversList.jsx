import React, { useState, useEffect } from 'react';
import useDrivers from '../hook/useDrivers.js';
import { useAuth } from '../../auth/hook/useAuth.js';
import { hasPermission } from '../../../shared/permissions.js';
import './drivers.scss';

export function DriversList() {
  const { drivers, loading, fetchDrivers, createDriver, deleteDriver } = useDrivers();
  const { user } = useAuth();
  const canManageDrivers = user && hasPermission(user.role_name, 'manage_drivers');
  const [showModal, setShowModal] = useState(false);

  // Search filter state
  const [searchQuery, setSearchQuery] = useState('');

  // Form state
  const [fullName, setFullName] = useState('');
  const [licenseNo, setLicenseNo] = useState('');
  const [licenseCategory, setLicenseCategory] = useState('LMV');
  const [licenseExpiryDate, setLicenseExpiryDate] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [safetyScore, setSafetyScore] = useState('100');
  const [status, setStatus] = useState('Available');

  useEffect(() => {
    fetchDrivers();
  }, [fetchDrivers]);

  const handleOpenModal = () => {
    setFullName('');
    setLicenseNo('');
    setLicenseCategory('LMV');
    setLicenseExpiryDate('');
    setContactNo('');
    setSafetyScore('100');
    setStatus('Available');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !licenseNo || !licenseExpiryDate || !contactNo) return;

    const payload = {
      full_name: fullName,
      license_number: licenseNo,
      license_category: licenseCategory,
      license_expiry_date: licenseExpiryDate,
      contact_number: contactNo,
      safety_score: parseFloat(safetyScore),
      status
    };

    try {
      await createDriver(payload);
      setShowModal(false);
    } catch (err) {
      // Error handled by hook toasts
    }
  };

  // Mask Contact Number
  const maskContact = (phone) => {
    if (!phone) return '—';
    if (phone.length >= 5) {
      return phone.slice(0, 5) + 'xxxxx';
    }
    return phone;
  };

  // Expiry Date Format: MM/YYYY
  const formatExpiryDate = (dateStr) => {
    if (!dateStr) return '—';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '—';
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const yyyy = date.getFullYear();
    return `${mm}/${yyyy}`;
  };

  const isExpired = (dateStr) => {
    if (!dateStr) return false;
    const expiryDate = new Date(dateStr);
    if (isNaN(expiryDate.getTime())) return false;
    const today = new Date();
    // Compare date to today
    return expiryDate < today;
  };

  // Deterministic completion rate generator to make the table look realistic
  const getCompletionRate = (id) => {
    const seed = id || 1;
    return `${(seed * 3 + 85) % 15 + 85}%`;
  };

  // Determine Safety Column badge based on safety score and status
  const getSafetyBadgeClass = (driver) => {
    if (driver.status?.toLowerCase() === 'suspended') return 'badge-suspended';
    if (driver.status?.toLowerCase() === 'on trip') return 'badge-on-trip';
    return 'badge-available';
  };

  const getSafetyBadgeText = (driver) => {
    if (driver.status?.toLowerCase() === 'suspended') return 'SUSPENDED';
    if (driver.status?.toLowerCase() === 'on trip') return 'ON TRIP';
    return 'AVAILABLE';
  };

  // Apply filters (search by name, license number)
  const filteredDrivers = drivers.filter(d => {
    const matchSearch = 
      d.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.license_number?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSearch;
  });

  return (
    <div className="drivers-registry-container">
      {/* Header section with page title & search / action */}
      <div className="drivers-header-row">
        <div className="title-section">
          <h1>Drivers & Safety Profiles</h1>
          <p className="page-subtitle">Manage driver credentials and operational status</p>
        </div>
        {canManageDrivers && (
          <button className="add-driver-btn" onClick={handleOpenModal}>
            + Add Driver
          </button>
        )}
      </div>

      {/* Search Bar matching top styling */}
      <div className="drivers-search-bar">
        <div className="search-wrapper">
          <svg className="search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search drivers, license numbers..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Drivers Table */}
      <div className="drivers-table-card">
        {loading && drivers.length === 0 ? (
          <div className="loading-spinner">Loading driver registry...</div>
        ) : (
          <table className="drivers-table">
            <thead>
              <tr>
                <th>Driver</th>
                <th>License No.</th>
                <th>Category</th>
                <th>Expiry</th>
                <th>Contact</th>
                <th>Safety Score</th>
                <th>Status</th>
                {canManageDrivers && <th style={{ width: '80px', textAlign: 'center' }}>ACTIONS</th>}
              </tr>
            </thead>
            <tbody>
              {filteredDrivers.length > 0 ? (
                filteredDrivers.map(driver => (
                  <tr key={driver.driver_id}>
                    <td className="driver-name">{driver.full_name}</td>
                    <td className="license-no">{driver.license_number}</td>
                    <td>{driver.license_category}</td>
                    <td>
                      <div className="expiry-date-cell">
                        <span>{formatExpiryDate(driver.license_expiry_date)}</span>
                        {isExpired(driver.license_expiry_date) && (
                          <span className="expire-badge">EXPIRE</span>
                        )}
                      </div>
                    </td>
                    <td className="contact-masked">{maskContact(driver.contact_number)}</td>
                    <td className="trip-completion">{driver.safety_score}</td>
                    <td>
                      <span className={`status-badge badge-${(driver.status || 'available').toLowerCase().replace(' ', '-')}`}>
                        {driver.status?.toUpperCase()}
                      </span>
                    </td>
                    {canManageDrivers && (
                      <td style={{ textAlign: 'center' }}>
                        <button className="delete-trash-btn" onClick={() => deleteDriver(driver.driver_id)} title="Delete Driver">
                          <svg className="trash-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="16" height="16">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={canManageDrivers ? 8 : 7} className="empty-row">No drivers registered matching search.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Status Bullets Reference */}
      <div className="status-reference-card">
        <h3 className="reference-title">TOGGLE STATUS REFERENCE</h3>
        <div className="reference-list">
          <div className="reference-item ref-available">
            <span className="bullet"></span>
            <span>Available</span>
          </div>
          <div className="reference-item ref-ontrip">
            <span className="bullet"></span>
            <span>On Trip</span>
          </div>
          <div className="reference-item ref-offduty">
            <span className="bullet"></span>
            <span>Off Duty</span>
          </div>
          <div className="reference-item ref-suspended">
            <span className="bullet"></span>
            <span>Suspended</span>
          </div>
        </div>
      </div>

      {/* Footer warning rule */}
      <div className="drivers-footer-rule">
        <svg className="warning-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>Rule: Expired license or Suspended status &rarr; blocked from trip assignment</span>
      </div>

      {/* Add Driver Modal Dialog */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Add Driver</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name*</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Alex" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>License Number*</label>
                  <input 
                    type="text" 
                    placeholder="e.g. DL-88213" 
                    value={licenseNo}
                    onChange={(e) => setLicenseNo(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>License Category</label>
                  <select value={licenseCategory} onChange={(e) => setLicenseCategory(e.target.value)}>
                    <option value="LMV">LMV</option>
                    <option value="HMV">HMV</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>License Expiry Date*</label>
                  <input 
                    type="date" 
                    value={licenseExpiryDate}
                    onChange={(e) => setLicenseExpiryDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Contact Number*</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 98765xxxxx" 
                    value={contactNo}
                    onChange={(e) => setContactNo(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Safety Score (0-100)*</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 96" 
                    value={safetyScore}
                    onChange={(e) => setSafetyScore(e.target.value)}
                    min="0"
                    max="100"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="Available">Available</option>
                  <option value="On Trip">On Trip</option>
                  <option value="Off Duty">Off Duty</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Add Driver</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DriversList;
