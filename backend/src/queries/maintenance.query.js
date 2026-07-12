export const GET_ALL_MAINTENANCE = `
  SELECT m.maintenance_id, m.vehicle_id, m.description, m.cost, m.status, m.created_at, m.closed_at, v.vehicle_name
  FROM maintenance_logs m
  LEFT JOIN vehicles v ON m.vehicle_id = v.vehicle_id
  ORDER BY m.maintenance_id DESC
`;

export const GET_MAINTENANCE_BY_ID = `
  SELECT maintenance_id, vehicle_id, description, cost, status, created_at, closed_at
  FROM maintenance_logs
  WHERE maintenance_id = $1
`;

export const INSERT_MAINTENANCE = `
  INSERT INTO maintenance_logs (vehicle_id, description, cost, status)
  VALUES ($1, $2, COALESCE($3, 0), COALESCE($4, 'Active'::maintenance_status_enum))
  RETURNING maintenance_id, vehicle_id, description, cost, status, created_at, closed_at
`;

export const UPDATE_MAINTENANCE = `
  UPDATE maintenance_logs
  SET vehicle_id = $2,
      description = $3,
      cost = $4,
      status = $5
  WHERE maintenance_id = $1
  RETURNING maintenance_id, vehicle_id, description, cost, status, created_at, closed_at
`;

export const DELETE_MAINTENANCE = `
  DELETE FROM maintenance_logs
  WHERE maintenance_id = $1
  RETURNING maintenance_id
`;
