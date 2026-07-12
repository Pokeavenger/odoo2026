/**
 * Validator for registration data.
 */
export function validateRegister(req, res, next) {
  const { full_name, email, password, role_name } = req.body;

  if (!full_name || typeof full_name !== 'string' || full_name.trim().length < 2) {
    return res.status(400).json({ message: 'Full name must be at least 2 characters long' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long' });
  }

  const validRoles = ['Fleet Manager', 'Driver', 'Safety Officer', 'Financial Analyst'];
  if (!role_name || !validRoles.includes(role_name)) {
    return res.status(400).json({ message: `Role name must be one of: ${validRoles.join(', ')}` });
  }

  next();
}

/**
 * Validator for login data.
 */
export function validateLogin(req, res, next) {
  const { email, password } = req.body;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  if (!password || typeof password !== 'string' || password.length === 0) {
    return res.status(400).json({ message: 'Password is required' });
  }

  next();
}
