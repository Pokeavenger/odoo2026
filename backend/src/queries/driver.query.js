export const GET_ALL_DRIVERS = `
  SELECT driver_id, full_name, license_number, license_category, license_expiry_date, contact_number, safety_score, status, created_at
  FROM drivers
  ORDER BY driver_id DESC
`;

export const GET_DRIVER_BY_ID = `
  SELECT driver_id, full_name, license_number, license_category, license_expiry_date, contact_number, safety_score, status, created_at
  FROM drivers
  WHERE driver_id = $1
`;

export const INSERT_DRIVER = `
  INSERT INTO drivers (full_name, license_number, license_category, license_expiry_date, contact_number, safety_score, status)
  VALUES ($1, $2, $3, $4, $5, COALESCE($6, 100.00), COALESCE($7, 'Available'::driver_status_enum))
  RETURNING driver_id, full_name, license_number, license_category, license_expiry_date, contact_number, safety_score, status, created_at
`;

export const UPDATE_DRIVER = `
  UPDATE drivers
  SET full_name = $2,
      license_number = $3,
      license_category = $4,
      license_expiry_date = $5,
      contact_number = $6,
      safety_score = $7,
      status = $8
  WHERE driver_id = $1
  RETURNING driver_id, full_name, license_number, license_category, license_expiry_date, contact_number, safety_score, status, created_at
`;

export const DELETE_DRIVER = `
  DELETE FROM drivers
  WHERE driver_id = $1
  RETURNING driver_id
`;
