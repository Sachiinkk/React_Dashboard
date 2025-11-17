import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Products from './pages/Products';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';
import MainLayout from './layouts/MainLayout';
import RequireAuth from './routes/RequireAuth';
import RequireRole from './routes/RequireRole';
import ProductAdmin from './pages/ProductAdmin';
import { useSelector } from 'react-redux';

export default function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang) i18n.changeLanguage(savedLang);
  }, [i18n]);

const theme = useSelector(state => state.theme.mode);

useEffect(() => {
  if (theme === "dark") document.documentElement.classList.add("dark");
  else document.documentElement.classList.remove("dark");
}, [theme]);

  return (
    
    <Routes>
      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<RequireAuth />}>
        <Route element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />

          {/* Admin only routes */}
          <Route element={<RequireRole allowedRoles={['admin']} />}>
            <Route path="users" element={<Users />} />
            <Route path="product-admin" element={<ProductAdmin />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* All authenticated users */}
          <Route path="products" element={<Products />} />

          <Route path="403" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      {/* Fallback for any unknown public route */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
