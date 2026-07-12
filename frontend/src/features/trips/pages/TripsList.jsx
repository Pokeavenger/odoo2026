import React, { useState, useEffect } from 'react';
import useTrips from '../hook/useTrips.js';
import api from '../../../shared/services/api.js';
import { useAuth } from '../../auth/hook/useAuth.js';
import { hasPermission } from '../../../shared/permissions.js';
import { toast } from 'react-toastify';
import './trips.scss';

export function TripsList() {
  const { trips, loading, fetchTrips, createTrip, updateTripStatus } = useTrips();
  const { user } = useAuth();
  const canCreateTrip = user && hasPermission(user.role_name, 'dispatch_trips');
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  
  // Selected Trip from Live Board (for lifecycle visualizer)
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Form State (Create Mode)
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [driverId, setDriverId] = useState('');
  const [cargoWeight, setCargoWeight] = useState('');
  const [plannedDistance, setPlannedDistance] = useState('');

  // Search Filter State (for live board)
  const [searchQuery, setSearchQuery] = useState('');

  // Initial load
  useEffect(() => {
    fetchTrips();
    
    // Fetch vehicles and drivers to populate select options
    async function fetchOptions() {
      try {
        const [vRes, dRes] = await Promise.all([
          api.get('/api/vehicles'),
          api.get('/api/drivers'),
        ]);
        setVehicles(vRes.data || []);
        setDrivers(dRes.data || []);
      } catch (err) {
        toast.error('Failed to load vehicles or drivers list');
      }
    }
    fetchOptions();
  }, [fetchTrips]);

  // Auto-refresh board every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      fetchTrips();
    }, 5000);
    return () => clearInterval(timer);
  }, [fetchTrips]);

  // Reset form / New Trip Mode
  const handleResetForm = () => {
    setSelectedTrip(null);
    setSource('');
    setDestination('');
    setVehicleId('');
    setDriverId('');
    setCargoWeight('');
    setPlannedDistance('');
  };

  // Listen for the custom "new-trip-click" event dispatched by Navbar
  useEffect(() => {
    const handleNewTripEvent = () => {
      handleResetForm();
    };
    window.addEventListener('trigger-new-trip', handleNewTripEvent);
    return () => window.removeEventListener('trigger-new-trip', handleNewTripEvent);
  }, []);

  // Filter available options for selects (vehicles and drivers with status = Available)
  // If we are editing/viewing a selected trip, we append that trip's current vehicle/driver so it doesn't appear empty.
  const availableVehiclesList = vehicles.filter(v => {
    if (selectedTrip && v.vehicle_id === selectedTrip.vehicle_id) return true;
    return v.status?.toLowerCase() === 'available';
  });

  const isExpired = (dateStr) => {
    if (!dateStr) return false;
    const expiryDate = new Date(dateStr);
    if (isNaN(expiryDate.getTime())) return false;
    const today = new Date();
    return expiryDate < today;
  };

  const availableDriversList = drivers.filter(d => {
    if (selectedTrip && d.driver_id === selectedTrip.driver_id) return true;
    const isLicenseExpired = isExpired(d.license_expiry_date);
    return d.status?.toLowerCase() === 'available' && !isLicenseExpired;
  });

  // Capacity Validation
  const selectedVehicleObj = vehicles.find(v => v.vehicle_id === Number(vehicleId));
  const selectedVehicleCapacity = selectedVehicleObj ? parseFloat(selectedVehicleObj.max_load_capacity) : 0;
  const enteredCargoWeight = cargoWeight ? parseFloat(cargoWeight) : 0;
  const isOverCapacity = enteredCargoWeight > selectedVehicleCapacity && selectedVehicleCapacity > 0;
  const capacityDiff = enteredCargoWeight - selectedVehicleCapacity;

  // Check if form is valid
  const isFormValid = source && destination && vehicleId && driverId && cargoWeight && plannedDistance && !isOverCapacity;

  // Handle Form Submission
  const handleDispatch = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const payload = {
      source,
      destination,
      vehicle_id: Number(vehicleId),
      driver_id: Number(driverId),
      cargo_weight: parseFloat(cargoWeight),
      planned_distance: parseFloat(plannedDistance),
      status: 'Dispatched'
    };

    try {
      await createTrip(payload);
      handleResetForm();
    } catch (err) {
      // Error handled by hook
    }
  };

  // Determine current lifecycle step value (for visual tracker)
  // Returns: 'draft', 'dispatched', 'completed', 'cancelled'
  const getActiveStep = () => {
    if (!selectedTrip) return 'draft';
    return selectedTrip.status?.toLowerCase() || 'draft';
  };

  const activeStep = getActiveStep();

  // Helper to format trip names
  const getTripLabel = (trip) => {
    const vName = trip.vehicle_name || 'Unassigned';
    const dName = trip.driver_name || 'Unassigned';
    return `${vName} / ${dName}`;
  };

  // Filter Live Board Cards
  const filteredTrips = trips.filter(t => {
    const matchSearch = 
      t.source?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.destination?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.vehicle_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.driver_name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSearch;
  });

  const getETA = (status) => {
    switch (status?.toLowerCase()) {
      case 'on trip':
      case 'dispatched': 
        return '45 min';
      case 'completed': return '—';
      case 'draft': return 'Awaiting driver';
      case 'cancelled': return 'Vehicle went to shop';
      default: return '—';
    }
  };

  const handleSelectCard = (trip) => {
    setSelectedTrip(trip);
    setSource(trip.source || '');
    setDestination(trip.destination || '');
    setVehicleId(String(trip.vehicle_id || ''));
    setDriverId(String(trip.driver_id || ''));
    setCargoWeight(String(trip.cargo_weight || ''));
    setPlannedDistance(String(trip.planned_distance || ''));
  };

  const handleUpdateStatus = async (statusVal) => {
    if (!selectedTrip) return;
    try {
      await updateTripStatus(selectedTrip.trip_id, { status: statusVal });
      setSelectedTrip(prev => prev ? { ...prev, status: statusVal } : null);
    } catch (err) {
      // Handled by hook
    }
  };

  return (
    <div className="trips-page-container">
      {/* Header section with page title & action */}
      <div className="drivers-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <div className="title-section">
          <h1>Trips & Dispatches</h1>
          <p className="page-subtitle">Schedule, dispatch, cancel, and complete trips for drivers and vehicles</p>
        </div>
        {canCreateTrip && (
          <button className="add-driver-btn" onClick={handleResetForm} style={{ backgroundColor: '#3b82f6' }}>
            + New Trip
          </button>
        )}
      </div>

      {/* Visual Lifecycle Progress Bar */}
      <div className="trip-lifecycle-card">
        <h3 className="lifecycle-title">TRIP LIFECYCLE</h3>
        <div className="lifecycle-steps">
          <div 
            className={`lifecycle-step ${activeStep === 'draft' ? 'active' : ''}`}
            onClick={() => canCreateTrip && handleUpdateStatus('Draft')}
          >
            <div className="bullet">1</div>
            <span className="step-label">Draft</span>
          </div>
          <div 
            className={`lifecycle-step ${activeStep === 'dispatched' || activeStep === 'on trip' ? 'active' : ''}`}
            onClick={() => canCreateTrip && handleUpdateStatus('Dispatched')}
          >
            <div className="bullet">2</div>
            <span className="step-label">Dispatched</span>
          </div>
          <div 
            className={`lifecycle-step ${activeStep === 'completed' ? 'active' : ''}`}
            onClick={() => canCreateTrip && handleUpdateStatus('Completed')}
          >
            <div className="bullet">3</div>
            <span className="step-label">Completed</span>
          </div>
          <div 
            className={`lifecycle-step ${activeStep === 'cancelled' ? 'active' : ''}`}
            onClick={() => canCreateTrip && handleUpdateStatus('Cancelled')}
          >
            <div className="bullet">4</div>
            <span className="step-label">Cancelled</span>
          </div>
        </div>
      </div>

      {/* Main Layout Area */}
      <div className="trips-main-layout">
        {/* Left Side: Create Trip / Info Card */}
        <div className="create-trip-card">
          {!canCreateTrip && !selectedTrip ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-secondary)' }}>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" width="48" height="48" style={{ marginBottom: '16px', color: '#3b82f6', display: 'inline-block' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25A7.5 7.5 0 1119.5 10.5z" />
              </svg>
              <h3 style={{ marginBottom: '8px' }}>Trips & Operations</h3>
              <p style={{ fontSize: '13px', lineHeight: '1.5' }}>Select a dispatched trip from the Live Board to view details or complete your active trip.</p>
            </div>
          ) : (
            <>
              <h3>{selectedTrip ? `Trip Details - TR${String(selectedTrip.trip_id).padStart(3, '0')}` : 'Create Trip'}</h3>
              <form onSubmit={handleDispatch} className="modal-form">
            <div className="form-row">
              <div className="form-group">
                <label>SOURCE</label>
                <input 
                  type="text" 
                  placeholder="e.g. Gandhinagar Depot" 
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  disabled={!!selectedTrip}
                  required
                />
              </div>
              <div className="form-group">
                <label>DESTINATION</label>
                <input 
                  type="text" 
                  placeholder="e.g. Ahmedabad Hub" 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  disabled={!!selectedTrip}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>VEHICLE (AVAILABLE ONLY)</label>
                <select 
                  value={vehicleId} 
                  onChange={(e) => setVehicleId(e.target.value)}
                  disabled={!!selectedTrip}
                  required
                >
                  <option value="">Select Vehicle...</option>
                  {availableVehiclesList.map(v => (
                    <option key={v.vehicle_id} value={v.vehicle_id}>
                      {v.vehicle_name} — {v.max_load_capacity >= 1000 ? `${v.max_load_capacity/1000} Ton` : `${v.max_load_capacity} kg`} capacity
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>DRIVER (AVAILABLE ONLY)</label>
                <select 
                  value={driverId} 
                  onChange={(e) => setDriverId(e.target.value)}
                  disabled={!!selectedTrip}
                  required
                >
                  <option value="">Select Driver...</option>
                  {availableDriversList.map(d => (
                    <option key={d.driver_id} value={d.driver_id}>
                      {d.full_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>CARGO WEIGHT (KG)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 700" 
                  value={cargoWeight}
                  onChange={(e) => setCargoWeight(e.target.value)}
                  disabled={!!selectedTrip}
                  required
                />
              </div>
              <div className="form-group">
                <label>PLANNED DISTANCE (KM)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 38" 
                  value={plannedDistance}
                  onChange={(e) => setPlannedDistance(e.target.value)}
                  disabled={!!selectedTrip}
                  required
                />
              </div>
            </div>

            {/* Capacity validation message block */}
            {isOverCapacity && (
              <div className="capacity-warning-block">
                <div className="warning-header">
                  <svg className="warning-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Vehicle Capacity Exceeded</span>
                </div>
                <div className="warning-text">
                  Vehicle Capacity: <strong>{selectedVehicleCapacity} kg</strong><br />
                  Cargo Weight: <strong>{enteredCargoWeight} kg</strong>
                </div>
                <div className="warning-highlight">
                  &times; Capacity exceeded by {capacityDiff} kg &mdash; dispatch blocked
                </div>
              </div>
            )}

            <div className="form-actions">
              {!selectedTrip ? (
                <>
                  <button 
                    type="submit" 
                    className="btn-dispatch"
                    disabled={!isFormValid}
                  >
                    Dispatch
                  </button>
                  <button type="button" className="btn-cancel" onClick={handleResetForm}>
                    Cancel
                  </button>
                </>
              ) : (
                <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
                  {(selectedTrip.status?.toLowerCase() === 'dispatched' || selectedTrip.status?.toLowerCase() === 'draft' || selectedTrip.status?.toLowerCase() === 'on trip') && (
                    <>
                      <button 
                        type="button" 
                        className="btn-dispatch" 
                        style={{ backgroundColor: '#10b981' }} 
                        onClick={() => handleUpdateStatus('Completed')}
                      >
                        Complete Trip
                      </button>
                      {canCreateTrip && (
                        <button 
                          type="button" 
                          className="btn-dispatch" 
                          style={{ backgroundColor: '#ef4444' }} 
                          onClick={() => handleUpdateStatus('Cancelled')}
                        >
                          Cancel Trip
                        </button>
                      )}
                    </>
                  )}
                  <button type="button" className="btn-cancel" onClick={handleResetForm} style={{ flex: 1 }}>
                    Close
                  </button>
                </div>
              )}
            </div>
          </form>
          </>
          )}
        </div>

        {/* Right Side: Live Board List Panel */}
        <div className="live-board-panel">
          <div className="board-header">
            <span className="board-title">LIVE BOARD</span>
            <span className="refresh-badge">Auto-refresh: 5s</span>
          </div>

          <div className="board-cards-list">
            {filteredTrips.length > 0 ? (
              filteredTrips.map(trip => {
                const isSelected = selectedTrip && selectedTrip.trip_id === trip.trip_id;
                const hasDetails = trip.vehicle_name && trip.driver_name;
                return (
                  <div 
                    key={trip.trip_id} 
                    className={`live-trip-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectCard(trip)}
                  >
                    <div className="card-top-row">
                      <span className="trip-id">TR{String(trip.trip_id).padStart(3, '0')}</span>
                      <span className={`metadata-tag ${!hasDetails ? 'unassigned' : ''}`}>
                        {hasDetails ? getTripLabel(trip) : 'Unassigned'}
                      </span>
                    </div>
                    <div className="card-route">
                      <span>{trip.source}</span>
                      <span>&rarr;</span>
                      <span>{trip.destination}</span>
                    </div>
                    <div className="card-footer">
                      <span className={`status-badge badge-${trip.status?.toLowerCase().replace(' ', '-')}`}>
                        {trip.status?.toUpperCase()}
                      </span>
                      <span className="footer-indicator">{getETA(trip.status)}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-board">No active trips match search query.</div>
            )}
          </div>

          {/* On Complete Notes Guide */}
          <div className="on-complete-notes">
            <svg className="info-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>
              <strong>ON COMPLETE:</strong> odometer &rarr; fuel log &rarr; expenses &rarr; Vehicle & Driver Available
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TripsList;
