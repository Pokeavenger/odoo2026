export const GET_ALL_FUEL_LOGS = `
  SELECT fuel_log_id, vehicle_id, liters, cost, log_date
  FROM fuel_logs
  ORDER BY fuel_log_id DESC
`;

export const GET_FUEL_LOG_BY_ID = `
  SELECT fuel_log_id, vehicle_id, liters, cost, log_date
  FROM fuel_logs
  WHERE fuel_log_id = $1
`;

export const INSERT_FUEL_LOG = `
  INSERT INTO fuel_logs (vehicle_id, liters, cost, log_date)
  VALUES ($1, $2, $3, COALESCE($4, CURRENT_DATE))
  RETURNING fuel_log_id, vehicle_id, liters, cost, log_date
`;

export const UPDATE_FUEL_LOG = `
  UPDATE fuel_logs
  SET vehicle_id = $2,
      liters = $3,
      cost = $4,
      log_date = $5
  WHERE fuel_log_id = $1
  RETURNING fuel_log_id, vehicle_id, liters, cost, log_date
`;

export const DELETE_FUEL_LOG = `
  DELETE FROM fuel_logs
  WHERE fuel_log_id = $1
  RETURNING fuel_log_id
`;
