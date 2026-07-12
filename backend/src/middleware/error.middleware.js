/**
 * Global Error Handler Middleware
 */
export function errorHandler(err, req, res, next) {
  // Log the error internally for debugging
  if (process.env.NODE_ENV !== 'test') {
    console.error('Error caught in global handler:', err);
  }

  // Postgres unique constraint violation
  if (err.code === '23505') {
    let message = 'Record already exists.';
    if (err.detail) {
      const match = err.detail.match(/Key \((.*?)\)=\(.*\) already exists/);
      if (match && match[1]) {
        const fieldName = match[1].replace(/_/g, ' ');
        const formattedField = fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
        message = `${formattedField} already exists.`;
      }
    }
    return res.status(409).json({ message });
  }

  // Postgres trigger-raised business rule violation (RAISE EXCEPTION)
  if (err.code === 'P0001') {
    return res.status(400).json({ message: err.message });
  }

  const status = err.status || 500;
  const response = {
    message: err.message || 'Internal Server Error',
  };

  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  return res.status(status).json(response);
}
