import pool from '../config/database.js';
import * as queries from '../queries/trip.query.js';

export async function findAll() {
  const { rows } = await pool.query(queries.GET_ALL_TRIPS);
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(queries.GET_TRIP_BY_ID, [id]);
  return rows[0];
}

export async function create({ source, destination, vehicleId, driverId, cargoWeight, plannedDistance, status }) {
  const { rows } = await pool.query(queries.INSERT_TRIP, [
    source,
    destination,
    vehicleId,
    driverId,
    cargoWeight,
    plannedDistance,
    status
  ]);
  return rows[0];
}

export async function update(id, { source, destination, vehicleId, driverId, cargoWeight, plannedDistance, actualDistance, fuelConsumed, status }) {
  const { rows } = await pool.query(queries.UPDATE_TRIP, [
    id,
    source,
    destination,
    vehicleId,
    driverId,
    cargoWeight,
    plannedDistance,
    actualDistance,
    fuelConsumed,
    status
  ]);
  return rows[0];
}

export async function updateStatus(id, { status, actualDistance, fuelConsumed }) {
  const { rows } = await pool.query(queries.UPDATE_TRIP_STATUS, [
    id,
    status,
    actualDistance,
    fuelConsumed
  ]);
  return rows[0];
}

export async function remove(id) {
  const { rows } = await pool.query(queries.DELETE_TRIP, [id]);
  return rows[0];
}
