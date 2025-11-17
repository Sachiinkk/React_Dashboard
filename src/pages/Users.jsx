import React, { useState } from 'react';
import Table from '../components/Table';
import UserModal from '../components/UserModal';
import { useGetUsersQuery, useAddUserMutation, useUpdateUserMutation, useDeleteUserMutation } from '../store/apiSlice';

export default function Users() {
  const { data: users = [], isLoading } = useGetUsersQuery();
  const [addUser] = useAddUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleEdit = (user) => { setSelectedUser(user); setModalOpen(true); };
  const handleDelete = async (id) => { if (window.confirm('Are you sure?')) await deleteUser(id); };
  const handleSubmit = async (form) => { selectedUser ? await updateUser({ id: selectedUser.id, ...form }) : await addUser(form); setModalOpen(false); setSelectedUser(null); };

  const columns = [{ header: 'Name', accessor: 'name' }, { header: 'Email', accessor: 'email' }];

  return (
    <div className="p-4">
      <button className="bg-green-500 text-white px-4 py-2 mb-2" onClick={() => setModalOpen(true)}>Add User</button>
      {isLoading ? <p>Loading...</p> : <Table columns={columns} data={users} onEdit={handleEdit} onDelete={handleDelete}/>}
      <UserModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} user={selectedUser}/>
    </div>
  );
}
