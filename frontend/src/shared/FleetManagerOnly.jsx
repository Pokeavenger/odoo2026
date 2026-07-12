import React from 'react';
import RoleGuard from './RoleGuard.jsx';

export function FleetManagerOnly() {
  return <RoleGuard permission="manage_fleet" />;
}
export default FleetManagerOnly;
