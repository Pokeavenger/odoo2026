import pool from '../config/database.js';
import * as queries from '../queries/maintenance.query.js';

export async function findAll() {
  const { rows } = await pool.query(queries.GET_ALL_MAINTENANCE);
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(queries.GET_MAINTENANCE_BY_ID, [id]);
  return rows[0];
}

export async function create({ vehicleId, description, cost, status }) {
  const { rows } = await pool.query(queries.INSERT_MAINTENANCE, [
    vehicleId,
    description,
    cost,
    status
  ]);
  return rows[0];
}

export async function update(id, { vehicleId, description, cost, status }) {
  const { rows } = await pool.query(queries.UPDATE_MAINTENANCE, [
    id,
    vehicleId,
    description,
    cost,
    status
  ]);
  return rows[0];
}

export async function remove(id) {
  const { rows } = await pool.query(queries.DELETE_MAINTENANCE, [id]);
  return rows[0];
}
