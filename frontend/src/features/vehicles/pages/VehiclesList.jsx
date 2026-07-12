import React, { useState, useEffect } from 'react';
import useVehicles from '../hook/useVehicles.js';
import './vehicles.scss';

export function VehiclesList() {
  const { vehicles, loading, fetchVehicles, createVehicle, deleteVehicle } = useVehicles();
  const [showModal, setShowModal] = useState(false);

  // Filters state
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchRegNo, setSearchRegNo] = useState('');

  // Form state
  const [regNo, setRegNo] = useState('');
  const [nameModel, setNameModel] = useState('');
  const [vehicleType, setVehicleType] = useState('Van');
  const [capacityVal, setCapacityVal] = useState('');
  const [capacityUnit, setCapacityUnit] = useState('kg');
  const [odometer, setOdometer] = useState('');
  const [acqCost, setAcqCost] = useState('');
  const [region, setRegion] = useState('North');
  const [status, setStatus] = useState('Available');

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  const handleOpenModal = () => {
    setRegNo('');
    setNameModel('');
    setVehicleType('Van');
    setCapacityVal('');
    setCapacityUnit('kg');
    setOdometer('');
    setAcqCost('');
    setRegion('North');
    setStatus('Available');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!regNo || !nameModel || !capacityVal) return;

    // Convert capacity to base value (kg)
    const numericCap = parseFloat(capacityVal);
    const finalCapacity = capacityUnit === 'Ton' ? numericCap * 1000 : numericCap;

    const payload = {
      registration_number: regNo,
      vehicle_name: nameModel,
      vehicle_type: vehicleType,
      max_load_capacity: finalCapacity,
      odometer: odometer ? parseFloat(odometer) : 0,
      acquisition_cost: acqCost ? parseFloat(acqCost) : 0,
      region,
      status
    };

    try {
      await createVehicle(payload);
      setShowModal(false);
    } catch (err) {
      // Error handled by hook toasts
    }
  };

  // Format Helper functions
  const formatCapacity = (cap) => {
    const numericCap = parseFloat(cap);
    if (isNaN(numericCap)) return '—';
    if (numericCap >= 1000) {
      return `${numericCap / 1000} Ton`;
    }
    return `${numericCap} kg`;
  };

  const formatOdometer = (odo) => {
    if (odo === undefined || odo === null) return '0';
    return Number(odo).toLocaleString();
  };

  const formatCost = (cost) => {
    if (!cost) return '0';
    return Number(cost).toLocaleString('en-IN');
  };

  // Filter Unique Options
  const vehicleTypes = ['All', ...new Set(vehicles.map(v => v.vehicle_type).filter(Boolean))];
  const statuses = ['All', 'Available', 'On Trip', 'In Shop', 'Retired'];

  // Apply filters
  const filteredVehicles = vehicles.filter(v => {
    const matchType = vehicleTypeFilter === 'All' || v.vehicle_type === vehicleTypeFilter;
    const matchStatus = statusFilter === 'All' || v.status?.toLowerCase() === statusFilter.toLowerCase() || (statusFilter === 'In Shop' && v.status?.toLowerCase() === 'in maintenance');
    const matchSearch = v.registration_number?.toLowerCase().includes(searchRegNo.toLowerCase());
    return matchType && matchStatus && matchSearch;
  });

  return (
    <div className="vehicles-registry-container">
      <div className="page-header-container">
        <h1>Vehicle Registry</h1>
      </div>

      {/* Filters & Actions Panel */}
      <div className="registry-filters-bar">
        <div className="filters-left-group">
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
            <label>SEARCH REG. NO...</label>
            <input 
              type="text" 
              placeholder="Search reg. no..." 
              value={searchRegNo}
              onChange={(e) => setSearchRegNo(e.target.value)}
            />
          </div>
        </div>
        <button className="add-vehicle-btn" onClick={handleOpenModal}>
          + Add Vehicle
        </button>
      </div>

      {/* Vehicle Registry Table */}
      <div className="registry-table-card">
        {loading && vehicles.length === 0 ? (
          <div className="loading-spinner">Loading fleet data...</div>
        ) : (
          <table className="registry-table">
            <thead>
              <tr>
                <th>REG. NO. (UNIQUE)</th>
                <th>NAME/MODEL</th>
                <th>TYPE</th>
                <th>CAPACITY</th>
                <th>ODOMETER</th>
                <th>ACQ. COST</th>
                <th>STATUS</th>
                <th style={{ width: '80px', textAlign: 'center' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.length > 0 ? (
                filteredVehicles.map(vehicle => (
                  <tr key={vehicle.vehicle_id}>
                    <td className="reg-number">{vehicle.registration_number}</td>
                    <td className="name-model">{vehicle.vehicle_name}</td>
                    <td>{vehicle.vehicle_type}</td>
                    <td>{formatCapacity(vehicle.max_load_capacity)}</td>
                    <td>{formatOdometer(vehicle.odometer)}</td>
                    <td>{formatCost(vehicle.acquisition_cost)}</td>
                    <td>
                      <span className={`status-badge badge-${(vehicle.status || 'available').toLowerCase().replace(' ', '-')}`}>
                        {vehicle.status?.toUpperCase() === 'IN MAINTENANCE' ? 'IN SHOP' : vehicle.status?.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="delete-trash-btn" onClick={() => deleteVehicle(vehicle.vehicle_id)} title="Delete Vehicle">
                        <svg className="trash-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="16" height="16">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="empty-row">No vehicles registered matching filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <div className="registry-footer-rule">
        Rule: Registration No. must be unique • Retired/In Shop vehicles are hidden from Trip Dispatcher
      </div>

      {/* Add Vehicle Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Add Vehicle</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Registration Number (Unique)*</label>
                  <input 
                    type="text" 
                    placeholder="e.g. GJ01AB4521" 
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Name/Model*</label>
                  <input 
                    type="text" 
                    placeholder="e.g. VAN-05" 
                    value={nameModel}
                    onChange={(e) => setNameModel(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Vehicle Type</label>
                  <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
                    <option value="Van">Van</option>
                    <option value="Truck">Truck</option>
                    <option value="Mini">Mini</option>
                    <option value="Minivan">Minivan</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Capacity*</label>
                  <div className="capacity-input-wrapper">
                    <input 
                      type="number" 
                      placeholder="e.g. 500" 
                      value={capacityVal}
                      onChange={(e) => setCapacityVal(e.target.value)}
                      required
                    />
                    <select value={capacityUnit} onChange={(e) => setCapacityUnit(e.target.value)}>
                      <option value="kg">kg</option>
                      <option value="Ton">Ton</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Odometer Reading (km)</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 74000" 
                    value={odometer}
                    onChange={(e) => setOdometer(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Acquisition Cost (₹)</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 620000" 
                    value={acqCost}
                    onChange={(e) => setAcqCost(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Region</label>
                  <select value={region} onChange={(e) => setRegion(e.target.value)}>
                    <option value="North">North</option>
                    <option value="South">South</option>
                    <option value="East">East</option>
                    <option value="West">West</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="Available">Available</option>
                    <option value="On Trip">On Trip</option>
                    <option value="In Shop">In Shop</option>
                    <option value="Retired">Retired</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Add Vehicle</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default VehiclesList;
