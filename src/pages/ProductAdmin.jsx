import React, { useState } from 'react';
import Table from '../components/Table';
import ProductModal from '../components/ProductModal';
import { useGetProductsQuery, useAddProductMutation, useUpdateProductMutation, useDeleteProductMutation } from '../store/apiSlice';

export default function ProductAdmin() {
  const { data: products = [], isLoading } = useGetProductsQuery();
  const [addProduct] = useAddProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleEdit = (product) => { setSelectedProduct(product); setModalOpen(true); };
  const handleDelete = async (id) => { if (window.confirm('Are you sure?')) await deleteProduct(id); };
  const handleSubmit = async (form) => { selectedProduct ? await updateProduct({ id: selectedProduct.id, ...form }) : await addProduct(form); setModalOpen(false); setSelectedProduct(null); };

  const columns = [{ header: 'Name', accessor: 'name' }, { header: 'Price', accessor: 'price' }];

  return (
    <div className="p-4">
      <button className="bg-green-500 text-white px-4 py-2 mb-2" onClick={() => setModalOpen(true)}>Add Product</button>
      {isLoading ? <p>Loading...</p> : <Table columns={columns} data={products} onEdit={handleEdit} onDelete={handleDelete}/>}
      <ProductModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} product={selectedProduct}/>
    </div>
  );
}
