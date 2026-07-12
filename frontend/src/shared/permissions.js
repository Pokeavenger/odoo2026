// Central Permissions configuration for role-based access control
export const PERMISSIONS = {
  'Fleet Manager': [
    'view_dashboard',
    'view_fleet',
    'manage_fleet',
    'view_drivers',
    'manage_drivers',
    'view_trips',
    'manage_trips',
    'view_maintenance',
    'manage_maintenance',
    'view_fuel_logs',
    'manage_fuel_logs',
    'view_expenses',
    'manage_expenses',
    'view_analytics',
    'dispatch_trips',
  ],
  'Driver': [
    'view_dashboard',
    'view_trips', // only their own trips (filtered at resource level)
    'view_fuel_logs',
    'manage_fuel_logs', // allowed to log fuel
  ],
  'Safety Officer': [
    'view_dashboard',
    'view_drivers',
    'view_trips',
    'manage_trips',
    'view_maintenance',
    'manage_maintenance',
    'view_fuel_logs',
    'view_analytics',
    'dispatch_trips',
  ],
  'Financial Analyst': [
    'view_dashboard',
    'view_fuel_logs',
    'view_expenses',
    'manage_expenses',
    'view_analytics',
  ],
};

/**
 * Check if a role has a specific permission
 * @param {string} roleName 
 * @param {string} permission 
 * @returns {boolean}
 */
export function hasPermission(roleName, permission) {
  if (!roleName) return false;
  const rolePermissions = PERMISSIONS[roleName];
  if (!rolePermissions) return false;
  return rolePermissions.includes(permission);
}
