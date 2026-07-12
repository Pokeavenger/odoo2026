import React, { useState, useEffect } from 'react';
import useFuel from '../hook/useFuel.js';
import useExpenses from '../../expenses/hook/useExpenses.js';
import api from '../../../shared/services/api.js';
import { toast } from 'react-toastify';
import './fuel.scss';

export function FuelList() {
  const { fuelLogs, fetchFuelLogs, createFuelLog } = useFuel();
  const { expenses, fetchExpenses, createExpense } = useExpenses();
  const [vehicles, setVehicles] = useState([]);

  // Modal display toggles
  const [showFuelModal, setShowFuelModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);

  // Fuel Form state
  const [fuelVehicleId, setFuelVehicleId] = useState('');
  const [fuelDate, setFuelDate] = useState(new Date().toISOString().split('T')[0]);
  const [fuelLiters, setFuelLiters] = useState('');
  const [fuelCost, setFuelCost] = useState('');

  // Expense Form state
  const [expVehicleId, setExpVehicleId] = useState('');
  const [expType, setExpType] = useState('Toll');
  const [expAmount, setExpAmount] = useState('');
  const [expDate, setExpDate] = useState(new Date().toISOString().split('T')[0]);
  const [expDesc, setExpDesc] = useState('');

  useEffect(() => {
    fetchFuelLogs();
    fetchExpenses();

    // Fetch vehicles for selector options
    async function fetchFormOptions() {
      try {
        const response = await api.get('/api/vehicles');
        setVehicles(response.data || []);
      } catch (err) {
        toast.error('Failed to load selector options');
      }
    }
    fetchFormOptions();
  }, [fetchFuelLogs, fetchExpenses]);

  // Handle Fuel Form Submit
  const handleFuelSubmit = async (e) => {
    e.preventDefault();
    if (!fuelVehicleId || !fuelLiters || !fuelCost) return;

    const payload = {
      vehicle_id: Number(fuelVehicleId),
      liters: parseFloat(fuelLiters),
      cost: parseFloat(fuelCost),
      logged_at: fuelDate
    };

    try {
      await createFuelLog(payload);
      setShowFuelModal(false);
      // Reset form
      setFuelVehicleId('');
      setFuelLiters('');
      setFuelCost('');
      setFuelDate(new Date().toISOString().split('T')[0]);
    } catch (err) {
      // Handled by hook
    }
  };

  // Handle Expense Form Submit
  const handleExpenseSubmit = async (e) => {
    e.preventDefault();
    if (!expVehicleId || !expAmount) return;

    const payload = {
      vehicle_id: Number(expVehicleId),
      expense_type: expType, // Toll, Maintenance, Other
      amount: parseFloat(expAmount),
      expense_date: expDate,
      description: expDesc
    };

    try {
      await createExpense(payload);
      setShowExpenseModal(false);
      // Reset form
      setExpVehicleId('');
      setExpType('Toll');
      setExpAmount('');
      setExpDate(new Date().toISOString().split('T')[0]);
      setExpDesc('');
    } catch (err) {
      // Handled by hook
    }
  };

  // Cost formatting with commas
  const formatCost = (val) => {
    const num = Number(val);
    if (isNaN(num)) return '0';
    return num.toLocaleString();
  };

  // Date display formatter: e.g. "05 Jul 2026"
  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return '—';
    const dateObj = new Date(dateStr);
    if (isNaN(dateObj.getTime())) return '—';
    const day = String(dateObj.getDate()).padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[dateObj.getMonth()];
    const yyyy = dateObj.getFullYear();
    return `${day} ${month} ${yyyy}`;
  };

  // Calculate Live Aggregate Total Cost
  const totalFuelCost = fuelLogs.reduce((sum, item) => sum + parseFloat(item.cost || 0), 0);
  const totalOtherCosts = expenses.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);
  const grandTotalCost = totalFuelCost + totalOtherCosts;

  return (
    <div className="fuel-page-container">
      {/* Title & Top Action Buttons */}
      <div className="fuel-header-row">
        <div className="title-section">
          <h1>Fuel & Expenses</h1>
          <p className="page-subtitle">Operational expenditure monitoring and logging.</p>
        </div>
        <div className="header-actions">
          <button className="btn-action-orange" onClick={() => setShowFuelModal(true)}>
            + Log Fuel
          </button>
          <button className="btn-action-orange" onClick={() => setShowExpenseModal(true)}>
            + Add Expense
          </button>
        </div>
      </div>

      {/* Fuel Logs Card */}
      <div className="fuel-card">
        <h3 className="card-title">FUEL LOGS</h3>
        <table className="fuel-table">
          <thead>
            <tr>
              <th>Vehicle</th>
              <th>Date</th>
              <th>Liters</th>
              <th>Fuel Cost</th>
            </tr>
          </thead>
          <tbody>
            {fuelLogs.length > 0 ? (
              fuelLogs.map((log) => (
                <tr key={log.fuel_id}>
                  <td className="vehicle-name-col">{log.vehicle_name || `Vehicle #${log.vehicle_id}`}</td>
                  <td>{formatDateDisplay(log.logged_at)}</td>
                  <td className="liters-col">{log.liters} L</td>
                  <td className="cost-col">${formatCost(log.cost)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="empty-row">No fuel usages logged yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Other Expenses Card */}
      <div className="fuel-card">
        <h3 className="card-title">OTHER EXPENSES (TOLL / MISC)</h3>
        <table className="fuel-table">
          <thead>
            <tr>
              <th>Trip</th>
              <th>Vehicle</th>
              <th>Toll</th>
              <th>Other</th>
              <th>Maint. (Linked)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {expenses.length > 0 ? (
              expenses.map((exp) => {
                const isToll = exp.expense_type?.toLowerCase() === 'toll';
                const isMaint = exp.expense_type?.toLowerCase() === 'maintenance';
                const isOther = exp.expense_type?.toLowerCase() === 'other';

                const assocVehicle = vehicles.find(v => v.vehicle_id === exp.vehicle_id);
                const vehicleStatus = assocVehicle ? assocVehicle.status || 'Available' : 'Available';

                return (
                  <tr key={exp.expense_id}>
                    <td className="trip-id-col">{exp.description || '—'}</td>
                    <td className="vehicle-name-col">{exp.vehicle_name || `Vehicle #${exp.vehicle_id}`}</td>
                    <td>${isToll ? formatCost(exp.amount) : '0'}</td>
                    <td>${isOther ? formatCost(exp.amount) : '0'}</td>
                    <td className="cost-col">${isMaint ? formatCost(exp.amount) : '0'}</td>
                    <td>
                      <span className={`status-badge badge-${vehicleStatus.toLowerCase()}`}>
                        {vehicleStatus.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="empty-row">No other expenses logged yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom Cost aggregate banner */}
      <div className="cost-banner-card">
        <div className="banner-left">
          <div className="calc-icon">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="22" height="22">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="calc-details">
            <span className="calc-title">AUTOMATIC OPERATIONAL CALCULATION</span>
            <span className="calc-formula">TOTAL OPERATIONAL COST (AUTO) = FUEL + MAINT</span>
          </div>
        </div>
        <div className="banner-right">
          <span className="total-cost-num">${formatCost(grandTotalCost)}</span>
          <span className="total-cost-label">SYSTEM AGGREGATE ESTIMATE</span>
        </div>
      </div>

      {/* Log Fuel Modal Popup */}
      {showFuelModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Log Fuel Usage</h3>
              <button className="close-btn" onClick={() => setShowFuelModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleFuelSubmit} className="modal-form">
              <div className="form-group">
                <label>Vehicle*</label>
                <select value={fuelVehicleId} onChange={(e) => setFuelVehicleId(e.target.value)} required>
                  <option value="">Select Vehicle...</option>
                  {vehicles.map(v => (
                    <option key={v.vehicle_id} value={v.vehicle_id}>{v.vehicle_name}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Liters Refuelled*</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 42" 
                    value={fuelLiters}
                    onChange={(e) => setFuelLiters(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Total Cost ($)*</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 3150" 
                    value={fuelCost}
                    onChange={(e) => setFuelCost(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Refuel Date</label>
                <input 
                  type="date" 
                  value={fuelDate}
                  onChange={(e) => setFuelDate(e.target.value)}
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowFuelModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Log Fuel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Expense Modal Popup */}
      {showExpenseModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Add Expense</h3>
              <button className="close-btn" onClick={() => setShowExpenseModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleExpenseSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Vehicle*</label>
                  <select value={expVehicleId} onChange={(e) => setExpVehicleId(e.target.value)} required>
                    <option value="">Select Vehicle...</option>
                    {vehicles.map(v => (
                      <option key={v.vehicle_id} value={v.vehicle_id}>{v.vehicle_name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Expense Type*</label>
                  <select value={expType} onChange={(e) => setExpType(e.target.value)} required>
                    <option value="Toll">Toll</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Amount ($)*</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 120" 
                    value={expAmount}
                    onChange={(e) => setExpAmount(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Expense Date</label>
                  <input 
                    type="date" 
                    value={expDate}
                    onChange={(e) => setExpDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Trip / Description (Optional)</label>
                <input 
                  type="text" 
                  placeholder="e.g. TR001 or Toll Description" 
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowExpenseModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Add Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default FuelList;
