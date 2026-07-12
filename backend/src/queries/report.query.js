export const GET_DASHBOARD_KPIS = `
  SELECT active_vehicles, available_vehicles, vehicles_in_maintenance, active_trips, pending_trips, drivers_on_duty, fleet_utilization_pct
  FROM vw_dashboard_kpis
`;

export const GET_VEHICLE_OPERATIONAL_COSTS = `
  SELECT vehicle_id, registration_number, total_fuel_cost, total_maintenance_cost, total_operational_cost
  FROM vw_vehicle_operational_cost
  ORDER BY total_operational_cost DESC
`;

export const GET_FUEL_EFFICIENCY = `
  SELECT trip_id, vehicle_id, driver_id, actual_distance, fuel_consumed, km_per_liter
  FROM vw_fuel_efficiency
  ORDER BY km_per_liter DESC
`;

export const GET_VEHICLE_ROI = `
  SELECT vehicle_id, registration_number, acquisition_cost, total_operational_cost, revenue_placeholder, roi
  FROM vw_vehicle_roi
  ORDER BY roi DESC
`;
