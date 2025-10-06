import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Users = ({ url }) => {
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${url}/api/adminusers/all`);
      setUsers(res.data);
    } catch (err) {
      toast.error("Failed to fetch users");
    }
  };

  const handleAddUser = async () => {
    try {
      await axios.post(`${url}/api/adminusers/add`, { email, password });
      toast.success("User added successfully");
      setEmail('');
      setPassword('');
      fetchUsers();
    } catch (err) {
      toast.error("Failed to add user");
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`${url}/api/adminusers/delete/${id}`);
      toast.success("User removed");
      fetchUsers();
    } catch (err) {
      toast.error("Failed to remove user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6 w-full">
      <h2 className="text-2xl font-bold mb-4">Manage Users</h2>

      <div className="mb-6 flex gap-4">
        <input
          type="email"
          placeholder="User Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded w-60"
        />
        <input
          type="password"
          placeholder="User Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded w-60"
        />
        <button onClick={handleAddUser} className="bg-green-600 text-white px-4 py-2 rounded">
          Add User
        </button>
      </div>

      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2">Email</th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td className="border border-gray-300 px-4 py-2">{user.email}</td>
              <td className="border border-gray-300 px-4 py-2">
                <button
                  onClick={() => handleDeleteUser(user._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
