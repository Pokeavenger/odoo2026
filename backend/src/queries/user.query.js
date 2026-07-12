export const FIND_USER_BY_EMAIL = `
  SELECT u.user_id, u.full_name, u.email, u.password_hash, u.is_active, u.created_at, r.role_name
  FROM users u
  JOIN roles r ON u.role_id = r.role_id
  WHERE u.email = $1
`;

export const FIND_USER_BY_ID = `
  SELECT u.user_id, u.full_name, u.email, u.is_active, u.created_at, r.role_name
  FROM users u
  JOIN roles r ON u.role_id = r.role_id
  WHERE u.user_id = $1
`;

export const FIND_ROLE_BY_NAME = `
  SELECT role_id, role_name
  FROM roles
  WHERE role_name = $1
`;

export const INSERT_USER = `
  INSERT INTO users (full_name, email, password_hash, role_id)
  VALUES ($1, $2, $3, $4)
  RETURNING user_id, full_name, email, is_active, created_at
`;

export const GET_ALL_USERS = `
  SELECT u.user_id, u.full_name, u.email, u.is_active, u.created_at, r.role_name
  FROM users u
  JOIN roles r ON u.role_id = r.role_id
  ORDER BY u.user_id ASC
`;
