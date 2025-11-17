import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/authSlice'; // ✅ matches authSlice export
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  // Hardcoded users
  const users = [
    { email: 'admin@company.com', password: 'admin123', role: 'admin', name: 'Admin User' },
    { email: 'user@company.com', password: 'user123', role: 'user', name: 'Regular User' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      toast.error('Invalid credentials. Try admin@company.com or user@company.com');
      return;
    }

    const token = 'mock-jwt-' + Math.random().toString(36).substring(2, 15);

    dispatch(
      loginSuccess({
        token,
        user: { name: found.name, email: found.email },
        role: found.role,
      })
    );

    toast.success(`Welcome back, ${found.name.split(' ')[0]}!`);
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-6 rounded shadow dark:bg-[#dbdbdb]">
        <h2 className="text-2xl mb-4">Login</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className="border px-3 py-2 rounded"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
          />
          <input
            className="border px-3 py-2 rounded"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            type="password"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
        </form>

        <div className="mt-4 text-sm text-gray-600">
          <div><strong>Test creds</strong></div>
          <div>Admin: admin@company.com / admin123</div>
          <div>User: user@company.com / user123</div>
        </div>
      </div>
    </div>
  );
}
