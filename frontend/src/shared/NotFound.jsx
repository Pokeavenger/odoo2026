import React from 'react';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="error-page">
      <div className="error-card">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="btn-primary">Return to Dashboard</Link>
      </div>
    </div>
  );
}
export default NotFound;
