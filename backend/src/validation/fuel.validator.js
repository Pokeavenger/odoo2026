export function validateFuelLog(req, res, next) {
  const { vehicle_id, liters, cost, log_date } = req.body;

  const vId = Number(vehicle_id);
  if (isNaN(vId) || vId <= 0) {
    return res.status(400).json({ message: 'A valid vehicle ID is required' });
  }

  const lit = Number(liters);
  if (isNaN(lit) || lit <= 0) {
    return res.status(400).json({ message: 'Liters must be a positive number' });
  }

  const c = Number(cost);
  if (isNaN(c) || c < 0) {
    return res.status(400).json({ message: 'Cost must be a non-negative number' });
  }

  if (log_date !== undefined && log_date !== null && isNaN(Date.parse(log_date))) {
    return res.status(400).json({ message: 'A valid log date is required' });
  }

  next();
}
