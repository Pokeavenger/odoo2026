import React, { useState, useEffect } from 'react';
import api from '../../../shared/services/api.js';
import { toast } from 'react-toastify';

export function Dashboard() {
  const [vehicles, setVehicles] = useState([]);
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [regionFilter, setRegionFilter] = useState('All');

  // Load Data
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [vehiclesRes, tripsRes, driversRes] = await Promise.all([
          api.get('/api/vehicles').catch(() => ({ data: [] })),
          api.get('/api/trips').catch(() => ({ data: [] })),
          api.get('/api/drivers').catch(() => ({ data: [] })),
        ]);

        setVehicles(vehiclesRes.data || []);
        setTrips(tripsRes.data || []);
        setDrivers(driversRes.data || []);
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Compute unique filter options
  const vehicleTypes = ['All', ...new Set(vehicles.map(v => v.vehicle_type).filter(Boolean))];
  const regions = ['All', ...new Set(vehicles.map(v => v.region).filter(Boolean))];
  const statuses = ['All', 'Available', 'On Trip', 'In Maintenance', 'Retired'];

  // Apply filters
  const filteredVehicles = vehicles.filter(v => {
    const matchType = vehicleTypeFilter === 'All' || v.vehicle_type === vehicleTypeFilter;
    const matchStatus = statusFilter === 'All' || v.status?.toLowerCase() === statusFilter.toLowerCase();
    const matchRegion = regionFilter === 'All' || v.region === regionFilter;
    return matchType && matchStatus && matchRegion;
  });

  const filteredTrips = trips.filter(t => {
    // Find associated vehicle for type and region filtering
    const vehicle = vehicles.find(v => v.vehicle_id === t.vehicle_id);
    const matchType = vehicleTypeFilter === 'All' || vehicle?.vehicle_type === vehicleTypeFilter;
    const matchRegion = regionFilter === 'All' || vehicle?.region === regionFilter;
    const matchStatus = statusFilter === 'All' || t.status?.toLowerCase() === statusFilter.toLowerCase();
    return matchType && matchRegion && matchStatus;
  });

  // Calculate dynamic metrics
  const totalVehiclesCount = filteredVehicles.length;
  const activeVehicles = filteredVehicles.filter(v => v.status?.toLowerCase() === 'on trip').length;
  const availableVehicles = filteredVehicles.filter(v => v.status?.toLowerCase() === 'available').length;
  const inMaintenance = filteredVehicles.filter(v => v.status?.toLowerCase() === 'in maintenance' || v.status?.toLowerCase() === 'in shop').length;
  
  const activeTripsCount = filteredTrips.filter(t => t.status?.toLowerCase() === 'on trip' || t.status?.toLowerCase() === 'dispatched').length;
  const pendingTripsCount = filteredTrips.filter(t => t.status?.toLowerCase() === 'draft').length;
  
  // Active drivers count (drivers currently assigned to active trips, or status 'On Duty')
  const activeDriversCount = drivers.filter(d => d.status?.toLowerCase() === 'active' || d.status?.toLowerCase() === 'on trip').length;

  const fleetUtilization = totalVehiclesCount > 0 
    ? Math.round((activeVehicles / totalVehiclesCount) * 100) 
    : 0;

  // Recent trips table data
  const recentTripsList = filteredTrips.slice(0, 4);

  // Status Distribution
  const statusCounts = {
    Available: vehicles.filter(v => v.status?.toLowerCase() === 'available').length,
    'On Trip': vehicles.filter(v => v.status?.toLowerCase() === 'on trip').length,
    'In Shop': vehicles.filter(v => v.status?.toLowerCase() === 'in maintenance' || v.status?.toLowerCase() === 'in shop').length,
    Retired: vehicles.filter(v => v.status?.toLowerCase() === 'retired').length,
  };

  const getETA = (status) => {
    switch (status?.toLowerCase()) {
      case 'on trip': return '45 min';
      case 'completed': return '—';
      case 'dispatched': return '1h 10m';
      case 'draft': return 'Awaiting vehicle';
      default: return '—';
    }
  };

  if (loading) {
    return <div className="loading-spinner">Loading dashboard data...</div>;
  }

  return (
    <div className="dashboard-container">
      {/* Filters */}
      <div className="filters-card">
        <h3 className="section-title">FILTERS</h3>
        <div className="filters-grid">
          <div className="filter-item">
            <label>VEHICLE TYPE</label>
            <select value={vehicleTypeFilter} onChange={(e) => setVehicleTypeFilter(e.target.value)}>
              {vehicleTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="filter-item">
            <label>STATUS</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="filter-item">
            <label>REGION</label>
            <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)}>
              {regions.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="kpis-grid">
        <div className="kpi-card border-blue">
          <span className="kpi-title">ACTIVE VEHICLES</span>
          <span className="kpi-value">{String(activeVehicles).padStart(2, '0')}</span>
        </div>
        <div className="kpi-card border-green">
          <span className="kpi-title">AVAILABLE VEHICLES</span>
          <span className="kpi-value">{String(availableVehicles).padStart(2, '0')}</span>
        </div>
        <div className="kpi-card border-orange">
          <span className="kpi-title">IN MAINTENANCE</span>
          <span className="kpi-value">{String(inMaintenance).padStart(2, '0')}</span>
        </div>
        <div className="kpi-card border-lightblue">
          <span className="kpi-title">ACTIVE TRIPS</span>
          <span className="kpi-value">{String(activeTripsCount).padStart(2, '0')}</span>
        </div>
        <div className="kpi-card border-cyan">
          <span className="kpi-title">PENDING TRIPS</span>
          <span className="kpi-value">{String(pendingTripsCount).padStart(2, '0')}</span>
        </div>
        <div className="kpi-card border-lavender">
          <span className="kpi-title">DRIVERS ON DUTY</span>
          <span className="kpi-value">{String(activeDriversCount).padStart(2, '0')}</span>
        </div>
        <div className="kpi-card border-white">
          <span className="kpi-title">FLEET UTILIZATION</span>
          <span className="kpi-value">{fleetUtilization}%</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="dashboard-content-layout">
        {/* Recent Trips Table */}
        <div className="dashboard-table-card">
          <h3 className="section-title">RECENT TRIPS</h3>
          <table className="recent-trips-table">
            <thead>
              <tr>
                <th>TRIP</th>
                <th>VEHICLE</th>
                <th>DRIVER</th>
                <th>STATUS</th>
                <th>ETA</th>
              </tr>
            </thead>
            <tbody>
              {recentTripsList.length > 0 ? (
                recentTripsList.map(trip => (
                  <tr key={trip.trip_id}>
                    <td className="trip-code">TR{String(trip.trip_id).padStart(3, '0')}</td>
                    <td>{trip.vehicle_name || '—'}</td>
                    <td>{trip.driver_name || '—'}</td>
                    <td>
                      <span className={`status-badge badge-${trip.status?.toLowerCase().replace(' ', '-')}`}>
                        {trip.status?.toUpperCase()}
                      </span>
                    </td>
                    <td className="eta-text">{getETA(trip.status)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-row">No recent trips found matching filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Vehicle Status Summary Chart */}
        <div className="vehicle-status-card">
          <h3 className="section-title">VEHICLE STATUS</h3>
          <div className="status-bars-list">
            {Object.entries(statusCounts).map(([status, count]) => {
              const maxVal = Math.max(...Object.values(statusCounts), 1);
              const percentage = (count / maxVal) * 100;
              const barClass = `bar-${status.toLowerCase().replace(' ', '-')}`;
              return (
                <div key={status} className="status-bar-row">
                  <div className="status-bar-info">
                    <span className="status-bar-name">{status.toUpperCase()}</span>
                    <span className="status-bar-count">{count}</span>
                  </div>
                  <div className="status-bar-bg">
                    <div className={`status-bar-fill ${barClass}`} style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
