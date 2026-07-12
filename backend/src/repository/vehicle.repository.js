import pool from '../config/database.js';
import * as queries from '../queries/vehicle.query.js';

export async function findAll() {
  const { rows } = await pool.query(queries.GET_ALL_VEHICLES);
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(queries.GET_VEHICLE_BY_ID, [id]);
  return rows[0];
}

export async function create({ registrationNumber, vehicleName, vehicleType, maxLoadCapacity, odometer, acquisitionCost, region, status }) {
  const { rows } = await pool.query(queries.INSERT_VEHICLE, [
    registrationNumber,
    vehicleName,
    vehicleType,
    maxLoadCapacity,
    odometer,
    acquisitionCost,
    region,
    status
  ]);
  return rows[0];
}

export async function update(id, { registrationNumber, vehicleName, vehicleType, maxLoadCapacity, odometer, acquisitionCost, region, status }) {
  const { rows } = await pool.query(queries.UPDATE_VEHICLE, [
    id,
    registrationNumber,
    vehicleName,
    vehicleType,
    maxLoadCapacity,
    odometer,
    acquisitionCost,
    region,
    status
  ]);
  return rows[0];
}

export async function remove(id) {
  const { rows } = await pool.query(queries.DELETE_VEHICLE, [id]);
  return rows[0];
}
