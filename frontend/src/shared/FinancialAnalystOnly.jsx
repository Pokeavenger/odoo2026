import React from 'react';
import RoleGuard from './RoleGuard.jsx';

export function FinancialAnalystOnly() {
  return <RoleGuard permission="view_expenses" />;
}
export default FinancialAnalystOnly;
