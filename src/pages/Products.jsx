import React, { useState, useEffect } from 'react';
import { useGetProductsQuery, useDeleteProductMutation } from '../store/apiSlice';
import toast from 'react-hot-toast';
import Table from '../components/Table';
import TableNoActions from '../components/TableNoActions';
import { useSelector } from 'react-redux';

export default function Products() {
  const auth = useSelector((state) => state.auth); // get logged-in user role
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState([0, 1000]); // min, max

  const { data: productsData, isLoading } = useGetProductsQuery({
    page,
    limit: 10,
    search,
    category: categoryFilter,
    priceMin: priceFilter[0],
    priceMax: priceFilter[1],
  });

  const [deleteProduct] = useDeleteProductMutation();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (productsData) setProducts(productsData);
  }, [productsData]);

  const handleDelete = async (id) => {
    if (auth.role !== 'admin') {
      toast.error('Only admin can delete');
      return;
    }

    const original = products;
    setProducts(products.filter((p) => p.id !== id));

    try {
      await deleteProduct(id).unwrap();
      toast.success('Product deleted');
    } catch (err) {
      toast.error('Delete failed');
      setProducts(original);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  // Define columns based on role
  const adminColumns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Category', accessor: 'category' },
    { header: 'Price', accessor: 'price' },
    { header: 'Stock', accessor: 'stock' },
  ];

  const nonAdminColumns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Price', accessor: 'price' },
  ];

  return (
    <div className="p-4">
      {auth.role === 'admin' ? (
        <Table
          data={products}
          columns={adminColumns}
          onDelete={handleDelete}
        />
      ) : (
        <TableNoActions
          data={products}
          columns={nonAdminColumns}
        />
      )}
    </div>
  );
}
