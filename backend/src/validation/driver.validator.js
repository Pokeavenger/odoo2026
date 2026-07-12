export function validateDriver(req, res, next) {
  const { full_name, license_number, license_category, license_expiry_date, contact_number, safety_score, status } = req.body;

  if (!full_name || typeof full_name !== 'string' || full_name.trim() === '') {
    return res.status(400).json({ message: 'Full name is required' });
  }

  if (!license_number || typeof license_number !== 'string' || license_number.trim() === '') {
    return res.status(400).json({ message: 'License number is required' });
  }

  if (!license_category || typeof license_category !== 'string' || license_category.trim() === '') {
    return res.status(400).json({ message: 'License category is required' });
  }

  if (!license_expiry_date || isNaN(Date.parse(license_expiry_date))) {
    return res.status(400).json({ message: 'A valid license expiry date is required' });
  }

  if (!contact_number || typeof contact_number !== 'string' || contact_number.trim() === '') {
    return res.status(400).json({ message: 'Contact number is required' });
  }

  if (safety_score !== undefined && safety_score !== null) {
    const score = Number(safety_score);
    if (isNaN(score) || score < 0 || score > 100) {
      return res.status(400).json({ message: 'Safety score must be between 0 and 100' });
    }
  }

  const validStatuses = ['Available', 'On Trip', 'Off Duty', 'Suspended'];
  if (status !== undefined && status !== null && !validStatuses.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  next();
}
