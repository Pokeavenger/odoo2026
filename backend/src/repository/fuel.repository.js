import pool from '../config/database.js';
import * as queries from '../queries/fuel.query.js';

export async function findAll() {
  const { rows } = await pool.query(queries.GET_ALL_FUEL_LOGS);
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(queries.GET_FUEL_LOG_BY_ID, [id]);
  return rows[0];
}

export async function create({ vehicleId, liters, cost, logDate }) {
  const { rows } = await pool.query(queries.INSERT_FUEL_LOG, [
    vehicleId,
    liters,
    cost,
    logDate
  ]);
  return rows[0];
}

export async function update(id, { vehicleId, liters, cost, logDate }) {
  const { rows } = await pool.query(queries.UPDATE_FUEL_LOG, [
    id,
    vehicleId,
    liters,
    cost,
    logDate
  ]);
  return rows[0];
}

export async function remove(id) {
  const { rows } = await pool.query(queries.DELETE_FUEL_LOG, [id]);
  return rows[0];
}
