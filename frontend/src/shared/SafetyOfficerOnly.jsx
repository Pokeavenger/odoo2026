import React from 'react';
import RoleGuard from './RoleGuard.jsx';

export function SafetyOfficerOnly() {
  return <RoleGuard permission="view_drivers" />;
}
export default SafetyOfficerOnly;
