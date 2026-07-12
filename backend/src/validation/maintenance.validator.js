export function validateMaintenance(req, res, next) {
  const { vehicle_id, description, cost, status } = req.body;

  const vId = Number(vehicle_id);
  if (isNaN(vId) || vId <= 0) {
    return res.status(400).json({ message: 'A valid vehicle ID is required' });
  }

  if (!description || typeof description !== 'string' || description.trim() === '') {
    return res.status(400).json({ message: 'Description is required' });
  }

  if (cost !== undefined && cost !== null) {
    const c = Number(cost);
    if (isNaN(c) || c < 0) {
      return res.status(400).json({ message: 'Cost must be a non-negative number' });
    }
  }

  const validStatuses = ['Active', 'Closed', 'Completed', 'Archive'];
  if (status !== undefined && status !== null && !validStatuses.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  next();
}
