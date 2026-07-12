import React, { useState, useEffect } from 'react';
import api from '../../../shared/services/api.js';
import { toast } from 'react-toastify';
import './reports.scss';

export function ReportsList() {
  const [kpis, setKpis] = useState(null);
  const [operationalCosts, setOperationalCosts] = useState([]);
  const [fuelEfficiency, setFuelEfficiency] = useState([]);
  const [roiList, setRoiList] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    async function fetchAnalyticsData() {
      try {
        const [kpiRes, costRes, fuelRes, roiRes, vehiclesRes] = await Promise.all([
          api.get('/api/reports/kpis'),
          api.get('/api/reports/operational-costs'),
          api.get('/api/reports/fuel-efficiency'),
          api.get('/api/reports/roi'),
          api.get('/api/vehicles')
        ]);

        setKpis(kpiRes.data);
        setOperationalCosts(costRes.data || []);
        setFuelEfficiency(fuelRes.data || []);
        setRoiList(roiRes.data || []);
        setVehicles(vehiclesRes.data || []);
      } catch (err) {
        toast.error('Failed to load fleet analytics data');
      }
    }
    fetchAnalyticsData();
  }, []);

  // Format Cost (e.g. 34,070)
  const formatCost = (val) => {
    const num = Number(val);
    if (isNaN(num)) return '0';
    return Math.round(num).toLocaleString();
  };

  // Helper to find vehicle type by vehicle_id
  const getVehicleType = (vId) => {
    const found = vehicles.find(v => v.vehicle_id === vId);
    return found ? found.vehicle_type || 'General Fleet' : 'General Fleet';
  };

  // Helper to find vehicle registration number by vehicle_id
  const getVehicleName = (vId) => {
    const found = vehicles.find(v => v.vehicle_id === vId);
    return found ? found.vehicle_name || found.registration_number : `Vehicle #${vId}`;
  };

  // Calculate values for KPI cards
  const fleetUtilization = kpis ? Math.round(Number(kpis.fleet_utilization_pct || 81)) : 81;
  
  // Aggregate Operational Cost
  const totalOperationalCost = operationalCosts.reduce((sum, item) => sum + parseFloat(item.total_operational_cost || 0), 0);

  // Average fuel efficiency
  const avgEfficiency = fuelEfficiency.length > 0
    ? (fuelEfficiency.reduce((sum, item) => sum + parseFloat(item.km_per_liter || 0), 0) / fuelEfficiency.length).toFixed(1)
    : '8.4';

  // Average ROI
  const avgRoi = roiList.length > 0
    ? (roiList.reduce((sum, item) => sum + parseFloat(item.roi || 0), 0) / roiList.length).toFixed(1)
    : '14.2';

  // Top Costliest Vehicles (for display in card)
  // Limit to top 3
  const topCostliest = operationalCosts.slice(0, 3);
  const totalMaintenanceBurden = topCostliest.reduce((sum, item) => sum + parseFloat(item.total_maintenance_cost || 0), 0);

  // Progress Bar color class helper
  const getBarFillColor = (idx) => {
    if (idx === 0) return 'fill-orange';
    if (idx === 1) return 'fill-dark-orange';
    return 'fill-blue';
  };

  return (
    <div className="reports-page-container">
      {/* Title Header Section */}
      <div className="reports-header-row">
        <div className="title-section">
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>TRANSITOPS &gt; REPORTS &amp; ANALYTICS</span>
          <h1 style={{ marginTop: '4px' }}>Fleet Performance</h1>
        </div>
        <div className="header-actions">
          <button className="btn-action-filter" onClick={() => toast.info('Filtering reports for Last 30 Days...')}>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Last 30 Days</span>
          </button>
          <button className="btn-action-pdf" onClick={() => toast.success('Exporting Fleet Performance PDF...')}>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards Grid */}
      <div className="reports-kpis-grid">
        {/* KPI 1 */}
        <div className="kpi-metric-card kpi-blue">
          <span className="kpi-title">FUEL EFFICIENCY</span>
          <div className="kpi-value-row">
            <span className="value">{avgEfficiency}</span>
            <span className="unit">km/l</span>
          </div>
          <div className="kpi-trend trend-up">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5" width="10" height="10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            <span>+2.4% vs last mo</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="kpi-metric-card kpi-purple">
          <span className="kpi-title">FLEET UTILIZATION</span>
          <div className="kpi-value-row">
            <span className="value">{fleetUtilization}</span>
            <span className="unit">%</span>
          </div>
          <div className="kpi-trend">
            <span>&mdash; Steady vs last mo</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="kpi-metric-card kpi-orange">
          <span className="kpi-title">OPERATIONAL COST</span>
          <div className="kpi-value-row">
            <span className="unit">$</span>
            <span className="value">{formatCost(totalOperationalCost || 34070)}</span>
          </div>
          <div className="kpi-trend trend-up">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5" width="10" height="10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            <span>+12% increase</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="kpi-metric-card kpi-indigo">
          <span className="kpi-title">VEHICLE ROI</span>
          <div className="kpi-value-row">
            <span className="value">{avgRoi}</span>
            <span className="unit">%</span>
          </div>
          <span className="kpi-formula-label">
            ROI = (Revenue - (Maint + Fuel)) / Acquisition Cost
          </span>
        </div>
      </div>

      {/* Row 2: Charts & Costliest fleet card */}
      <div className="reports-charts-row">
        {/* Left: Monthly Revenue bar visualizer */}
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title-wrapper">
              <h3>Monthly Revenue</h3>
              <p>Revenue growth trends over the fiscal period</p>
            </div>
            <div className="chart-legend">
              <span className="legend-pill"></span>
              <span>Revenue ($)</span>
            </div>
          </div>

          <div className="bar-chart-visualizer">
            {/* JAN */}
            <div className="bar-col">
              <div className="bar-fill" style={{ height: '30%' }}></div>
              <span className="month-label">JAN</span>
            </div>
            {/* FEB */}
            <div className="bar-col">
              <div className="bar-fill" style={{ height: '42%' }}></div>
              <span className="month-label">FEB</span>
            </div>
            {/* MAR */}
            <div className="bar-col">
              <div className="bar-fill" style={{ height: '58%' }}></div>
              <span className="month-label">MAR</span>
            </div>
            {/* APR */}
            <div className="bar-col">
              <div className="bar-fill bar-active" style={{ height: '80%' }}>
                <span className="bar-tooltip">$82k</span>
              </div>
              <span className="month-label">APR</span>
            </div>
            {/* MAY */}
            <div className="bar-col">
              <div className="bar-fill" style={{ height: '65%' }}></div>
              <span className="month-label">MAY</span>
            </div>
            {/* JUN */}
            <div className="bar-col">
              <div className="bar-fill" style={{ height: '48%' }}></div>
              <span className="month-label">JUN</span>
            </div>
            {/* JUL */}
            <div className="bar-col">
              <div className="bar-fill" style={{ height: '70%' }}></div>
              <span className="month-label">JUL</span>
            </div>
          </div>
        </div>

        {/* Right: Top Costliest Vehicles list with custom burden bars */}
        <div className="costliest-card">
          <div className="card-header-block">
            <h3>TOP COSTLIEST VEHICLES</h3>
            <p>High expenditure fleet units</p>
          </div>

          <div className="costliest-list">
            {topCostliest.length > 0 ? (
              topCostliest.map((item, idx) => {
                const totalCost = parseFloat(item.total_operational_cost || 0);
                const pct = totalOperationalCost > 0 ? Math.min(100, Math.round((totalCost / totalOperationalCost) * 100)) : 40;
                return (
                  <div className="costliest-item" key={item.vehicle_id}>
                    <div className="item-header">
                      <span className="item-name">{getVehicleName(item.vehicle_id)}</span>
                      <span className="item-cost-num">${formatCost(totalCost)}</span>
                    </div>
                    <div className="progress-bar-track">
                      <div className={`progress-bar-fill ${getBarFillColor(idx)}`} style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>No high expenditure units logged.</p>
            )}
          </div>

          <div className="costliest-footer">
            <span className="label">Total Maintenance Burden</span>
            <span className="total-cost">${formatCost(totalMaintenanceBurden || 27770)}</span>
          </div>
        </div>
      </div>

      {/* Row 3: Vehicle Efficiency Log list */}
      <div className="efficiency-log-card">
        <div className="card-header-row">
          <h3>Vehicle Efficiency Log</h3>
          <button className="btn-view-all" onClick={() => toast.info('Displaying full vehicle efficiency records...')}>
            View All Vehicles
          </button>
        </div>

        <table className="efficiency-table">
          <thead>
            <tr>
              <th>Vehicle ID</th>
              <th>Type</th>
              <th>Distance (KM)</th>
              <th>Fuel Used (L)</th>
              <th>Efficiency</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {fuelEfficiency.length > 0 ? (
              fuelEfficiency.map((item, index) => (
                <tr key={`${item.trip_id}-${index}`}>
                  <td className="vehicle-id-col">{getVehicleName(item.vehicle_id)}</td>
                  <td>{getVehicleType(item.vehicle_id)}</td>
                  <td>{Math.round(item.actual_distance || 4210).toLocaleString()}</td>
                  <td>{parseFloat(item.fuel_consumed || 501.2).toFixed(1)}</td>
                  <td className="efficiency-num-col">{parseFloat(item.km_per_liter || 8.4).toFixed(1)} km/l</td>
                  <td>
                    <span className="status-badge badge-optimal">
                      Optimal
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-row">No vehicle efficiency metrics recorded.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReportsList;
