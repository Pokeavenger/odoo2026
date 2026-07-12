import pool from '../config/database.js';
import * as queries from '../queries/driver.query.js';

export async function findAll() {
  const { rows } = await pool.query(queries.GET_ALL_DRIVERS);
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(queries.GET_DRIVER_BY_ID, [id]);
  return rows[0];
}

export async function create({ fullName, licenseNumber, licenseCategory, licenseExpiryDate, contactNumber, safetyScore, status }) {
  const { rows } = await pool.query(queries.INSERT_DRIVER, [
    fullName,
    licenseNumber,
    licenseCategory,
    licenseExpiryDate,
    contactNumber,
    safetyScore,
    status
  ]);
  return rows[0];
}

export async function update(id, { fullName, licenseNumber, licenseCategory, licenseExpiryDate, contactNumber, safetyScore, status }) {
  const { rows } = await pool.query(queries.UPDATE_DRIVER, [
    id,
    fullName,
    licenseNumber,
    licenseCategory,
    licenseExpiryDate,
    contactNumber,
    safetyScore,
    status
  ]);
  return rows[0];
}

export async function remove(id) {
  const { rows } = await pool.query(queries.DELETE_DRIVER, [id]);
  return rows[0];
}
