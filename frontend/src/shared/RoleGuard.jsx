import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/hook/useAuth.js';
import { hasPermission } from './permissions.js';

export function RoleGuard({ permission }) {
  const { user } = useAuth();

  if (!user || !hasPermission(user.role_name, permission)) {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
}

export default RoleGuard;
