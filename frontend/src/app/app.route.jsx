import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Public from '../shared/Public.jsx';
import Private from '../shared/Private.jsx';
import PrivateLayout from '../shared/PrivateLayout.jsx';
import Login from '../features/auth/pages/Login.jsx';
import Register from '../features/auth/pages/Register.jsx';
import Dashboard from '../features/dashboard/pages/Dashboard.jsx';
import VehiclesList from '../features/vehicles/pages/VehiclesList.jsx';
import DriversList from '../features/drivers/pages/DriversList.jsx';
import TripsList from '../features/trips/pages/TripsList.jsx';
import MaintenanceList from '../features/maintenance/pages/MaintenanceList.jsx';
import FuelList from '../features/fuel/pages/FuelList.jsx';
import ExpensesList from '../features/expenses/pages/ExpensesList.jsx';
import ReportsList from '../features/reports/pages/ReportsList.jsx';
import SettingsList from '../features/settings/pages/SettingsList.jsx';
import Forbidden from '../shared/Forbidden.jsx';
import NotFound from '../shared/NotFound.jsx';
import RoleGuard from '../shared/RoleGuard.jsx';

export const router = createBrowserRouter([
  // Public Routes (Accessible only when logged out)
  {
    element: <Public />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
    ],
  },
  // Private Routes (Accessible only when logged in)
  {
    element: <Private />,
    children: [
      {
        element: <PrivateLayout />,
        children: [
          { path: '/', element: <Dashboard /> },
          
          // Role-protected routes using RoleGuard
          {
            element: <RoleGuard permission="view_fleet" />,
            children: [{ path: '/vehicles', element: <VehiclesList /> }],
          },
          {
            element: <RoleGuard permission="view_drivers" />,
            children: [{ path: '/drivers', element: <DriversList /> }],
          },
          {
            element: <RoleGuard permission="view_trips" />,
            children: [{ path: '/trips', element: <TripsList /> }],
          },
          {
            element: <RoleGuard permission="view_maintenance" />,
            children: [{ path: '/maintenance', element: <MaintenanceList /> }],
          },
          {
            element: <RoleGuard permission="view_fuel_logs" />,
            children: [{ path: '/fuel-logs', element: <FuelList /> }],
          },
          {
            element: <RoleGuard permission="view_expenses" />,
            children: [{ path: '/expenses', element: <ExpensesList /> }],
          },
          {
            element: <RoleGuard permission="view_analytics" />,
            children: [{ path: '/reports', element: <ReportsList /> }],
          },
          { path: '/settings', element: <SettingsList /> },
        ],
      },
    ],
  },
  // Error Routes
  { path: '/forbidden', element: <Forbidden /> },
  { path: '*', element: <NotFound /> },
]);

export default router;
