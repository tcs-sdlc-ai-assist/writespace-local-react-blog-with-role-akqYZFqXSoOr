import React, { useState, useEffect } from 'react';
import { getUsers, saveUsers } from '../utils/storage';
import { getCurrentUser } from '../utils/auth';
import { getAvatar } from '../components/Avatar';
import UserRow from '../components/UserRow';

const DEFAULT_ADMIN = {
  id: 'uuid-admin',
  displayName: 'Admin',
  username: 'admin',
  role: 'admin',
  createdAt: 'N/A',
};

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    try {
      setUsers(getUsers());
    } catch (err) {
      console.error('Failed to load users:', err);
      setUsers([]);
    }

    try {
      setCurrentUser(getCurrentUser());
    } catch (err) {
      console.error('Failed to get current user:', err);
      setCurrentUser(null);
    }
  }, []);

  const allUsers = [DEFAULT_ADMIN, ...users];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const trimmedDisplayName = displayName.trim();
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedDisplayName || !trimmedUsername || !trimmedPassword) {
      setError('All fields are required.');
      return;
    }

    const usernameTaken = allUsers.some(
      (u) => u.username.toLowerCase() === trimmedUsername.toLowerCase()
    );

    if (usernameTaken) {
      setError('Username is already taken.');
      return;
    }

    const newUser = {
      id: crypto.randomUUID(),
      displayName: trimmedDisplayName,
      username: trimmedUsername,
      password: trimmedPassword,
      role,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];

    try {
      saveUsers(updatedUsers);
      setUsers(updatedUsers);
      setDisplayName('');
      setUsername('');
      setPassword('');
      setRole('user');
      setSuccess('User created successfully.');
    } catch (err) {
      console.error('Failed to save new user:', err);
      setError('Failed to create user. Please try again.');
    }
  };

  const handleDelete = (userId) => {
    const updatedUsers = users.filter((u) => u.id !== userId);

    try {
      saveUsers(updatedUsers);
      setUsers(updatedUsers);
    } catch (err) {
      console.error('Failed to delete user:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">User Management</h1>

      {/* Create User Form */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Create New User</h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="create-displayName" className="block text-sm font-medium text-gray-700 mb-1">
                Display Name
              </label>
              <input
                id="create-displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Display Name"
                required
                aria-required="true"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="create-username" className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                id="create-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
                aria-required="true"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="create-password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="create-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                aria-required="true"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="create-role" className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                id="create-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              >
                <option value="user">user</option>
                <option value="admin">admin</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm mt-3" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="text-green-500 text-sm mt-3" role="status">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Create User
          </button>
        </form>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th scope="col" className="px-4 py-3 text-sm font-semibold text-gray-600">
                  User
                </th>
                <th scope="col" className="px-4 py-3 text-sm font-semibold text-gray-600">
                  Role
                </th>
                <th scope="col" className="px-4 py-3 text-sm font-semibold text-gray-600">
                  Created
                </th>
                <th scope="col" className="px-4 py-3 text-sm font-semibold text-gray-600 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {allUsers.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  onDelete={handleDelete}
                  isCurrentUser={user.id === currentUser?.userId}
                  isDefaultAdmin={user.id === 'uuid-admin'}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserManagement;
