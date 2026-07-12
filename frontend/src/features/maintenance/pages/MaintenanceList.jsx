import React, { useState, useEffect } from 'react';
import useMaintenance from '../hook/useMaintenance.js';
import api from '../../../shared/services/api.js';
import { toast } from 'react-toastify';
import './maintenance.scss';

export function MaintenanceList() {
  const { maintenanceLogs, loading, fetchMaintenanceLogs, createMaintenanceLog, updateMaintenanceLog } = useMaintenance();
  const [vehicles, setVehicles] = useState([]);
  
  // Selected maintenance log for updating/viewing
  const [selectedLog, setSelectedLog] = useState(null);

  // Form State
  const [vehicleId, setVehicleId] = useState('');
  const [description, setDescription] = useState('');
  const [cost, setCost] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState('Active');

  useEffect(() => {
    fetchMaintenanceLogs();
    
    // Fetch all vehicles for dropdown selection
    async function fetchVehiclesList() {
      try {
        const response = await api.get('/api/vehicles');
        setVehicles(response.data || []);
      } catch (err) {
        toast.error('Failed to load vehicles list');
      }
    }
    fetchVehiclesList();
  }, [fetchMaintenanceLogs]);

  const handleSelectRow = (log) => {
    setSelectedLog(log);
    setVehicleId(String(log.vehicle_id || ''));
    setDescription(log.description || '');
    setCost(String(log.cost || ''));
    if (log.created_at) {
      setDate(new Date(log.created_at).toISOString().split('T')[0]);
    }
    setStatus(log.status || 'Active');
  };

  const handleResetForm = () => {
    setSelectedLog(null);
    setVehicleId('');
    setDescription('');
    setCost('');
    setDate(new Date().toISOString().split('T')[0]);
    setStatus('Active');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!vehicleId || !description) return;

    const payload = {
      vehicle_id: Number(vehicleId),
      description,
      cost: cost ? parseFloat(cost) : 0,
      status
    };

    try {
      if (selectedLog) {
        await updateMaintenanceLog(selectedLog.maintenance_id, payload);
      } else {
        await createMaintenanceLog(payload);
      }
      handleResetForm();
      // Reload vehicles list to reflect status updates
      const response = await api.get('/api/vehicles');
      setVehicles(response.data || []);
    } catch (err) {
      // Error handled by hook
    }
  };

  // Format Cost to display commas (e.g. 2,500)
  const formatCost = (val) => {
    const num = Number(val);
    if (isNaN(num)) return '0';
    return num.toLocaleString();
  };

  // Format Date for display
  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return '—';
    const dateObj = new Date(dateStr);
    if (isNaN(dateObj.getTime())) return '—';
    const dd = String(dateObj.getDate()).padStart(2, '0');
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const yyyy = dateObj.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  };

  const getBarClass = (statusStr) => {
    const s = statusStr?.toLowerCase();
    if (s === 'active' || s === 'in shop') return 'bar-in-shop';
    if (s === 'completed') return 'bar-completed';
    return 'bar-archive';
  };

  const getBadgeClass = (statusStr) => {
    const s = statusStr?.toLowerCase();
    if (s === 'active' || s === 'in shop') return 'badge-in-shop';
    if (s === 'completed') return 'badge-completed';
    return 'badge-archive';
  };

  const getBadgeText = (statusStr) => {
    const s = statusStr?.toUpperCase();
    if (s === 'ACTIVE') return 'IN SHOP';
    return s;
  };

  const availableVehicles = vehicles.filter(v => {
    if (selectedLog && v.vehicle_id === selectedLog.vehicle_id) return true;
    return v.status?.toLowerCase() === 'available';
  });

  const activeMaintenanceLogs = maintenanceLogs.filter(log => {
    const isLogActive = log.status?.toLowerCase() === 'active' || log.status?.toLowerCase() === 'in shop';
    const assocVehicle = vehicles.find(v => v.vehicle_id === log.vehicle_id);
    const isVehicleAvailable = assocVehicle?.status?.toLowerCase() === 'available';
    return isLogActive && !isVehicleAvailable;
  });

  return (
    <div className="maintenance-page-container">
      {/* Title Header */}
      <div className="title-section">
        <h1>Maintenance</h1>
        <p className="page-subtitle">Service management and historical maintenance logs.</p>
      </div>

      <div className="maintenance-main-layout">
        {/* Left Side: Log Service Record Form Card */}
        <div className="log-service-card">
          <div className="card-header-with-icon">
            <svg className="header-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>{selectedLog ? 'Update Service Record' : 'Log Service Record'}</span>
          </div>

          <form onSubmit={handleSubmit} className="modal-form">
            <div className="form-group">
              <label>Vehicle</label>
              <select 
                value={vehicleId} 
                onChange={(e) => setVehicleId(e.target.value)}
                required
              >
                <option value="">Select Vehicle...</option>
                {availableVehicles.map(v => (
                  <option key={v.vehicle_id} value={v.vehicle_id}>
                    {v.vehicle_name} ({v.status?.toUpperCase() === 'IN MAINTENANCE' || v.status?.toUpperCase() === 'IN SHOP' ? 'IN SHOP' : v.status?.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Service Type</label>
              <input 
                type="text" 
                placeholder="e.g. Oil Change" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Cost</label>
                <div className="input-prefix-wrapper">
                  <span className="prefix">$</span>
                  <input 
                    type="number" 
                    placeholder="2500" 
                    value={cost}
                    onChange={(e) => setCost(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Active">Active (In Shop)</option>
                <option value="Completed">Completed</option>
                <option value="Archive">Archive</option>
              </select>
            </div>

            <button type="submit" className="btn-save">
              {selectedLog ? 'Update Record' : 'Save'}
            </button>
            
            {selectedLog && (
              <button type="button" className="btn-cancel" onClick={handleResetForm} style={{ marginTop: '8px', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
                Cancel Edit
              </button>
            )}
          </form>

          {/* Available -> In Shop Transition Diagram */}
          <div className="flow-diagram-wrapper">
            <div className="flow-graphic">
              <div className="flow-node">
                <span className="bullet bullet-available"></span>
                <span className="node-label">Available</span>
              </div>
              <div className="flow-arrow-container">
                <span className="arrow">&rarr;</span>
                <span>creating active record</span>
              </div>
              <div className="flow-node">
                <span className="bullet bullet-inshop"></span>
                <span className="node-label">In Shop</span>
              </div>
              <div className="flow-arrow-container">
                <span className="arrow">&rarr;</span>
                <span>closing record</span>
              </div>
              <div className="flow-node">
                <span className="bullet bullet-available"></span>
                <span className="node-label">Available</span>
              </div>
            </div>
            <p className="flow-note">
              Note: In Shop vehicles are removed from the dispatch pool.
            </p>
          </div>
        </div>

        {/* Right Side: Service Log Table Card */}
        <div className="service-log-card">
          <div className="board-header">
            <div className="board-title-wrapper">
              <svg className="header-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" width="18" height="18">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>SERVICE LOG</span>
            </div>
            <button className="btn-export" onClick={() => toast.info('Exporting service log data...')}>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="12" height="12">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Export Data</span>
            </button>
          </div>

          <table className="service-log-table">
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Cost</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {activeMaintenanceLogs.length > 0 ? (
                activeMaintenanceLogs.map(log => (
                  <tr 
                    key={log.maintenance_id} 
                    className={`clickable-row ${selectedLog && selectedLog.maintenance_id === log.maintenance_id ? 'selected-row' : ''}`}
                    onClick={() => handleSelectRow(log)}
                  >
                    <td>
                      <div className="vehicle-cell-wrapper">
                        <span className={`status-bar ${getBarClass(log.status)}`}></span>
                        <span>{log.vehicle_name || `Vehicle #${log.vehicle_id}`}</span>
                      </div>
                    </td>
                    <td className="service-desc">{log.description}</td>
                    <td className="service-cost">${formatCost(log.cost)}</td>
                    <td>
                      <span className={`status-badge ${getBadgeClass(log.status)}`}>
                        {getBadgeText(log.status)}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="empty-row">No service records logged in registry.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MaintenanceList;
