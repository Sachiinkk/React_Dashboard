import React, { useState, useEffect } from 'react';

export default function UserModal({ isOpen, onClose, onSubmit, user }) {
  const [form, setForm] = useState({ name: '', email: '' });

  useEffect(() => { if (user) setForm(user); }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); setForm({ name: '', email: '' }); };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-4 rounded w-96">
        <h2 className="text-xl mb-4">{user ? 'Edit User' : 'Add User'}</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" className="border p-2 w-full mb-2" value={form.name} onChange={handleChange} required/>
          <input type="email" name="email" placeholder="Email" className="border p-2 w-full mb-2" value={form.email} onChange={handleChange} required/>
          <div className="flex justify-end">
            <button type="button" className="mr-2 px-4 py-2 border" onClick={onClose}>Cancel</button>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2">{user ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
