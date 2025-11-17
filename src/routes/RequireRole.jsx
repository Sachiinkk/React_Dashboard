import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * Usage:
 * <Route element={<RequireRole allowedRoles={['admin']} />}>
 *   <Route path="users" element={<Users />} />
 * </Route>
 */
export default function RequireRole({ allowedRoles = [] }) {
  const role = useSelector((s) => s.auth.role);

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/403" replace />;
  }
  return <Outlet />;
}
