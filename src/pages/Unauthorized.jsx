import React from 'react';
import { Link } from 'react-router-dom';

export default function Unauthorized() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">403 — Unauthorized</h2>
        <p className="mb-4">You don't have permission to access this page.</p>
        <Link to="/dashboard" className="px-4 py-2 bg-blue-600 text-white rounded">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
