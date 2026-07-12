export function validateVehicle(req, res, next) {
  const { registration_number, vehicle_name, vehicle_type, max_load_capacity, odometer, acquisition_cost, status } = req.body;

  if (!registration_number || typeof registration_number !== 'string' || registration_number.trim() === '') {
    return res.status(400).json({ message: 'Registration number is required' });
  }

  if (!vehicle_name || typeof vehicle_name !== 'string' || vehicle_name.trim() === '') {
    return res.status(400).json({ message: 'Vehicle name is required' });
  }

  if (!vehicle_type || typeof vehicle_type !== 'string' || vehicle_type.trim() === '') {
    return res.status(400).json({ message: 'Vehicle type is required' });
  }

  const capacity = Number(max_load_capacity);
  if (isNaN(capacity) || capacity <= 0) {
    return res.status(400).json({ message: 'Max load capacity must be a positive number' });
  }

  if (odometer !== undefined && odometer !== null) {
    const odo = Number(odometer);
    if (isNaN(odo) || odo < 0) {
      return res.status(400).json({ message: 'Odometer must be a non-negative number' });
    }
  }

  const cost = Number(acquisition_cost);
  if (isNaN(cost) || cost < 0) {
    return res.status(400).json({ message: 'Acquisition cost must be a non-negative number' });
  }

  const validStatuses = ['Available', 'On Trip', 'In Shop', 'Retired'];
  if (status !== undefined && status !== null && !validStatuses.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  next();
}
