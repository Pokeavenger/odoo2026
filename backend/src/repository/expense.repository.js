import pool from '../config/database.js';
import * as queries from '../queries/expense.query.js';

export async function findAll() {
  const { rows } = await pool.query(queries.GET_ALL_EXPENSES);
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(queries.GET_EXPENSE_BY_ID, [id]);
  return rows[0];
}

export async function create({ vehicleId, expenseType, amount, expenseDate, description }) {
  const { rows } = await pool.query(queries.INSERT_EXPENSE, [
    vehicleId,
    expenseType,
    amount,
    expenseDate,
    description
  ]);
  return rows[0];
}

export async function update(id, { vehicleId, expenseType, amount, expenseDate, description }) {
  const { rows } = await pool.query(queries.UPDATE_EXPENSE, [
    id,
    vehicleId,
    expenseType,
    amount,
    expenseDate,
    description
  ]);
  return rows[0];
}

export async function remove(id) {
  const { rows } = await pool.query(queries.DELETE_EXPENSE, [id]);
  return rows[0];
}
