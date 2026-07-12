export function validateTrip(req, res, next) {
  const { source, destination, vehicle_id, driver_id, cargo_weight, planned_distance, status } = req.body;

  if (!source || typeof source !== 'string' || source.trim() === '') {
    return res.status(400).json({ message: 'Source is required' });
  }

  if (!destination || typeof destination !== 'string' || destination.trim() === '') {
    return res.status(400).json({ message: 'Destination is required' });
  }

  const vId = Number(vehicle_id);
  if (isNaN(vId) || vId <= 0) {
    return res.status(400).json({ message: 'A valid vehicle ID is required' });
  }

  const dId = Number(driver_id);
  if (isNaN(dId) || dId <= 0) {
    return res.status(400).json({ message: 'A valid driver ID is required' });
  }

  const weight = Number(cargo_weight);
  if (isNaN(weight) || weight <= 0) {
    return res.status(400).json({ message: 'Cargo weight must be a positive number' });
  }

  const distance = Number(planned_distance);
  if (isNaN(distance) || distance <= 0) {
    return res.status(400).json({ message: 'Planned distance must be a positive number' });
  }

  const validStatuses = ['Draft', 'Dispatched', 'Completed', 'Cancelled'];
  if (status !== undefined && status !== null && !validStatuses.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  next();
}

export function validateTripStatus(req, res, next) {
  const { status, actual_distance, fuel_consumed } = req.body;

  const validStatuses = ['Draft', 'Dispatched', 'Completed', 'Cancelled'];
  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  if (status === 'Completed') {
    if (actual_distance === undefined || actual_distance === null) {
      return res.status(400).json({ message: 'Actual distance is required to complete trip' });
    }
    const dist = Number(actual_distance);
    if (isNaN(dist) || dist <= 0) {
      return res.status(400).json({ message: 'Actual distance must be a positive number' });
    }

    if (fuel_consumed === undefined || fuel_consumed === null) {
      return res.status(400).json({ message: 'Fuel consumed is required to complete trip' });
    }
    const fuel = Number(fuel_consumed);
    if (isNaN(fuel) || fuel <= 0) {
      return res.status(400).json({ message: 'Fuel consumed must be a positive number' });
    }
  }

  next();
}
