import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/hook/useAuth.js';

export function Public() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-spinner">Loading session...</div>;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
export default Public;
