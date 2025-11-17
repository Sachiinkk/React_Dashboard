import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';

export default function Header() {
    const dispatch = useDispatch();
    const user = useSelector((s) => s.auth.user);
    const role = useSelector((s) => s.auth.role);

    function handleLogout() {
        dispatch(logout());
    }

    return (
        <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-3">
                <button className="md:hidden px-2 py-1 border rounded">☰</button>
                <div className="text-lg font-semibold">{user?.name} Dashboard</div>
            </div>

            <div className="flex items-center gap-4">
                <div className="text-sm">
                    <div>{user?.name || 'Guest'}</div>
                    <div className="text-xs text-gray-500">Role: {role || '—'}</div>
                </div>

                <button
                    onClick={handleLogout}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:opacity-90"
                >
                    Logout
                </button>
            </div>
        </header>
    );
}
