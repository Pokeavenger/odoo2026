import pool from '../config/database.js';
import * as queries from '../queries/user.query.js';

/**
 * Finds a user by email, including password_hash and role_name.
 */
export async function findByEmail(email) {
  const { rows } = await pool.query(queries.FIND_USER_BY_EMAIL, [email]);
  return rows[0];
}

/**
 * Finds a user by ID, excluding password_hash, including role_name.
 */
export async function findById(id) {
  const { rows } = await pool.query(queries.FIND_USER_BY_ID, [id]);
  return rows[0];
}

/**
 * Finds a role by its name.
 */
export async function findRoleByName(roleName) {
  const { rows } = await pool.query(queries.FIND_ROLE_BY_NAME, [roleName]);
  return rows[0];
}

/**
 * Registers a new user.
 */
export async function createUser({ fullName, email, passwordHash, roleId }) {
  const { rows } = await pool.query(queries.INSERT_USER, [fullName, email, passwordHash, roleId]);
  return rows[0];
}

export async function findAll() {
  const { rows } = await pool.query(queries.GET_ALL_USERS);
  return rows;
}
