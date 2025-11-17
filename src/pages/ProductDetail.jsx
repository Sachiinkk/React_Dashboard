import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetProductsQuery, useDeleteProductMutation } from '../store/apiSlice';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const auth = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { data: products } = useGetProductsQuery();
  const [deleteProduct] = useDeleteProductMutation();

  const product = products?.find((p) => p.id === parseInt(id));

  if (!product) return <div>Loading...</div>;

  const handleDelete = async () => {
    if (auth.role !== 'admin') return toast.error('Only admin can delete');

    try {
      await deleteProduct(product.id).unwrap();
      toast.success('Deleted');
      navigate('/products');
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="p-4 border rounded shadow">
      <h2 className="text-xl font-bold">{product.name}</h2>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Stock:</strong> {product.stock}</p>
      <p><strong>Description:</strong> {product.description}</p>

      {auth.role === 'admin' && (
        <div className="mt-4 flex gap-2">
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded"
            onClick={() => navigate(`/products/${product.id}/edit`)}
          >
            Edit
          </button>
          <button
            className="bg-red-500 text-white px-3 py-1 rounded"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
