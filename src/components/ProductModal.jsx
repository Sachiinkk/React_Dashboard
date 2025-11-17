import React, { useState, useEffect } from 'react';

export default function ProductModal({ isOpen, onClose, onSubmit, product }) {
  const [form, setForm] = useState({ name: '', price: '' });
  useEffect(() => { if (product) setForm(product); }, [product]);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); setForm({ name: '', price: '' }); };
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-4 rounded w-96">
        <h2 className="text-xl mb-4">{product ? 'Edit Product' : 'Add Product'}</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Product Name" className="border p-2 w-full mb-2" value={form.name} onChange={handleChange} required/>
          <input type="number" name="price" placeholder="Price" className="border p-2 w-full mb-2" value={form.price} onChange={handleChange} required/>
          <div className="flex justify-end">
            <button type="button" className="mr-2 px-4 py-2 border" onClick={onClose}>Cancel</button>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2">{product ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
