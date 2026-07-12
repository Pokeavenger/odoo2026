export function validateExpense(req, res, next) {
  const { vehicle_id, expense_type, amount, expense_date } = req.body;

  const vId = Number(vehicle_id);
  if (isNaN(vId) || vId <= 0) {
    return res.status(400).json({ message: 'A valid vehicle ID is required' });
  }

  const validTypes = ['Toll', 'Maintenance', 'Other'];
  if (!expense_type || !validTypes.includes(expense_type)) {
    return res.status(400).json({ message: `Expense type must be one of: ${validTypes.join(', ')}` });
  }

  const amt = Number(amount);
  if (isNaN(amt) || amt < 0) {
    return res.status(400).json({ message: 'Amount must be a non-negative number' });
  }

  if (expense_date !== undefined && expense_date !== null && isNaN(Date.parse(expense_date))) {
    return res.status(400).json({ message: 'A valid expense date is required' });
  }

  next();
}
