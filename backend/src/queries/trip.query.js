export const GET_ALL_TRIPS = `
  SELECT 
    t.trip_id, 
    t.source, 
    t.destination, 
    t.vehicle_id, 
    t.driver_id, 
    t.cargo_weight, 
    t.planned_distance, 
    t.actual_distance, 
    t.fuel_consumed, 
    t.status, 
    t.created_at, 
    t.dispatched_at, 
    t.completed_at,
    v.vehicle_name,
    d.full_name AS driver_name
  FROM trips t
  LEFT JOIN vehicles v ON t.vehicle_id = v.vehicle_id
  LEFT JOIN drivers d ON t.driver_id = d.driver_id
  ORDER BY t.trip_id DESC
`;

export const GET_TRIP_BY_ID = `
  SELECT 
    t.trip_id, 
    t.source, 
    t.destination, 
    t.vehicle_id, 
    t.driver_id, 
    t.cargo_weight, 
    t.planned_distance, 
    t.actual_distance, 
    t.fuel_consumed, 
    t.status, 
    t.created_at, 
    t.dispatched_at, 
    t.completed_at,
    v.vehicle_name,
    d.full_name AS driver_name
  FROM trips t
  LEFT JOIN vehicles v ON t.vehicle_id = v.vehicle_id
  LEFT JOIN drivers d ON t.driver_id = d.driver_id
  WHERE t.trip_id = $1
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
