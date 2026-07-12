import React from 'react';
import RoleGuard from './RoleGuard.jsx';

export function DriverOnly() {
  return <RoleGuard permission="view_trips" />;
}
export default DriverOnly;
