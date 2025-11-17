import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function RequireAuth() {
  const auth = useSelector((state) => state.auth);

  if (!auth?.token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />; // ✅ Nested routes render
}
