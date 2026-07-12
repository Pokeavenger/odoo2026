export const GET_ALL_VEHICLES = `
  SELECT vehicle_id, registration_number, vehicle_name, vehicle_type, max_load_capacity, odometer, acquisition_cost, region, status, created_at
  FROM vehicles
  ORDER BY vehicle_id DESC
`;

export const GET_VEHICLE_BY_ID = `
  SELECT vehicle_id, registration_number, vehicle_name, vehicle_type, max_load_capacity, odometer, acquisition_cost, region, status, created_at
  FROM vehicles
  WHERE vehicle_id = $1
`;

export const INSERT_VEHICLE = `
  INSERT INTO vehicles (registration_number, vehicle_name, vehicle_type, max_load_capacity, odometer, acquisition_cost, region, status)
  VALUES ($1, $2, $3, $4, COALESCE($5, 0), $6, $7, COALESCE($8, 'Available'::vehicle_status_enum))
  RETURNING vehicle_id, registration_number, vehicle_name, vehicle_type, max_load_capacity, odometer, acquisition_cost, region, status, created_at
`;

export const UPDATE_VEHICLE = `
  UPDATE vehicles
  SET registration_number = $2,
      vehicle_name = $3,
      vehicle_type = $4,
      max_load_capacity = $5,
      odometer = $6,
      acquisition_cost = $7,
      region = $8,
      status = $9
  WHERE vehicle_id = $1
  RETURNING vehicle_id, registration_number, vehicle_name, vehicle_type, max_load_capacity, odometer, acquisition_cost, region, status, created_at
`;

export const DELETE_VEHICLE = `
  DELETE FROM vehicles
  WHERE vehicle_id = $1
  RETURNING vehicle_id
`;
