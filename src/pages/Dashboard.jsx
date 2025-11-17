import React from 'react';
import { useGetUsersQuery, useGetProductsQuery } from '../store/apiSlice';

export default function Dashboard() {

  // Fetch users & products via RTK Query
  const { data: users, isLoading: usersLoading } = useGetUsersQuery();
  const { data: products, isLoading: productsLoading } = useGetProductsQuery();

  // Default values until data loads
  const totalUsers = usersLoading ? '...' : users?.length ?? 0;
  const totalProducts = productsLoading ? '...' : products?.length ?? 0;

  // If you have a "sessions" API, I can add it.
  const activeSessions = 0; // change later if needed

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Total Users */}
        <div className="p-4 rounded shadow bg-white dark:bg-[#0e1a2a]">
          <div className="text-sm text-white">Total Users</div>
          <div className="text-2xl text-white font-bold">{totalUsers}</div>
        </div>

        {/* Total Products */}
        <div className="p-4 rounded shadow bg-white dark:bg-[#0e1a2a]">
          <div className="text-sm text-white">Total Products</div>
          <div className="text-2xl text-white font-bold">{totalProducts}</div>
        </div>

        {/* Active Sessions */}
        <div className="p-4 rounded shadow bg-white dark:bg-[#0e1a2a]">
          <div className="text-sm text-white">Active Sessions</div>
          <div className="text-2xl text-white font-bold">{activeSessions}</div>
        </div>

      </div>
    </div>
  );
}
