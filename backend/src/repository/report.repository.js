import pool from '../config/database.js';
import * as queries from '../queries/report.query.js';

export async function getDashboardKPIs() {
  const { rows } = await pool.query(queries.GET_DASHBOARD_KPIS);
  return rows[0];
}

export async function getVehicleOperationalCosts() {
  const { rows } = await pool.query(queries.GET_VEHICLE_OPERATIONAL_COSTS);
  return rows;
}

export async function getFuelEfficiency() {
  const { rows } = await pool.query(queries.GET_FUEL_EFFICIENCY);
  return rows;
}

export async function getVehicleROI() {
  const { rows } = await pool.query(queries.GET_VEHICLE_ROI);
  return rows;
}
