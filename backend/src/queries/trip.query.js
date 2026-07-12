export const GET_ALL_TRIPS = `
  SELECT trip_id, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, actual_distance, fuel_consumed, status, created_at, dispatched_at, completed_at
  FROM trips
  ORDER BY trip_id DESC
`;

export const GET_TRIP_BY_ID = `
  SELECT trip_id, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, actual_distance, fuel_consumed, status, created_at, dispatched_at, completed_at
  FROM trips
  WHERE trip_id = $1
`;

export const INSERT_TRIP = `
  INSERT INTO trips (source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, status)
  VALUES ($1, $2, $3, $4, $5, $6, COALESCE($7, 'Draft'::trip_status_enum))
  RETURNING trip_id, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, actual_distance, fuel_consumed, status, created_at, dispatched_at, completed_at
`;

export const UPDATE_TRIP = `
  UPDATE trips
  SET source = $2,
      destination = $3,
      vehicle_id = $4,
      driver_id = $5,
      cargo_weight = $6,
      planned_distance = $7,
      actual_distance = $8,
      fuel_consumed = $9,
      status = $10
  WHERE trip_id = $1
  RETURNING trip_id, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, actual_distance, fuel_consumed, status, created_at, dispatched_at, completed_at
`;

export const UPDATE_TRIP_STATUS = `
  UPDATE trips
  SET status = $2,
      actual_distance = COALESCE($3, actual_distance),
      fuel_consumed = COALESCE($4, fuel_consumed)
  WHERE trip_id = $1
  RETURNING trip_id, source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, actual_distance, fuel_consumed, status, created_at, dispatched_at, completed_at
`;

export const DELETE_TRIP = `
  DELETE FROM trips
  WHERE trip_id = $1
  RETURNING trip_id
`;
