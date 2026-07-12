import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/hook/useAuth.js';

export function Private() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-spinner">Loading session...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
export default Private;
