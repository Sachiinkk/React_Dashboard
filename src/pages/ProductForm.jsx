// ProductForm.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { useAddProductMutation, useUpdateProductMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function ProductForm({ existingProduct }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: existingProduct || {},
  });
  const navigate = useNavigate();
  const [addProduct] = useAddProductMutation();
  const [updateProduct] = useUpdateProductMutation();

  const onSubmit = async (data) => {
    try {
      if (existingProduct) await updateProduct({ id: existingProduct.id, ...data }).unwrap();
      else await addProduct(data).unwrap();

      toast.success('Saved successfully');
      navigate('/products');
    } catch (err) {
      toast.error('Failed to save');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <input
        {...register('name', { required: 'Name is required' })}
        placeholder="Product Name"
        className="border px-2 py-1 rounded"
      />
      {errors.name && <span className="text-red-500">{errors.name.message}</span>}

      <input
        type="number"
        {...register('price', { required: 'Price required', min: { value: 0, message: 'Must be >= 0' } })}
        placeholder="Price"
        className="border px-2 py-1 rounded"
      />
      {errors.price && <span className="text-red-500">{errors.price.message}</span>}

      <input
        {...register('category', { required: 'Category required' })}
        placeholder="Category"
        className="border px-2 py-1 rounded"
      />
      {errors.category && <span className="text-red-500">{errors.category.message}</span>}

      <input
        type="number"
        {...register('stock', { required: 'Stock required', min: 0 })}
        placeholder="Stock"
        className="border px-2 py-1 rounded"
      />

      <textarea
        {...register('description')}
        placeholder="Description"
        className="border px-2 py-1 rounded"
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        {existingProduct ? 'Update' : 'Add'} Product
      </button>
    </form>
  );
}
