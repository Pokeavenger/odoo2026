export const GET_ALL_EXPENSES = `
  SELECT expense_id, vehicle_id, expense_type, amount, expense_date, description
  FROM expenses
  ORDER BY expense_id DESC
`;

export const GET_EXPENSE_BY_ID = `
  SELECT expense_id, vehicle_id, expense_type, amount, expense_date, description
  FROM expenses
  WHERE expense_id = $1
`;

export const INSERT_EXPENSE = `
  INSERT INTO expenses (vehicle_id, expense_type, amount, expense_date, description)
  VALUES ($1, $2, $3, COALESCE($4, CURRENT_DATE), $5)
  RETURNING expense_id, vehicle_id, expense_type, amount, expense_date, description
`;

export const UPDATE_EXPENSE = `
  UPDATE expenses
  SET vehicle_id = $2,
      expense_type = $3,
      amount = $4,
      expense_date = $5,
      description = $6
  WHERE expense_id = $1
  RETURNING expense_id, vehicle_id, expense_type, amount, expense_date, description
`;

export const DELETE_EXPENSE = `
  DELETE FROM expenses
  WHERE expense_id = $1
  RETURNING expense_id
`;
