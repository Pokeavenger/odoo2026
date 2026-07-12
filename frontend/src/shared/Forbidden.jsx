import React from 'react';
import { Link } from 'react-router-dom';

export function Forbidden() {
  return (
    <div className="error-page">
      <div className="error-card">
        <h1>403</h1>
        <h2>Access Denied</h2>
        <p>You do not have permission to view this resource.</p>
        <Link to="/" className="btn-primary">Return to Dashboard</Link>
      </div>
    </div>
  );
}
export default Forbidden;
