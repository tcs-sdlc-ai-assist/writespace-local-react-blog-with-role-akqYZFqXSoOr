import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getPosts, getUsers, savePosts } from '../utils/storage';
import { getCurrentUser } from '../utils/auth';
import StatCard from '../components/StatCard';

function AdminDashboard() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    try {
      const allPosts = getPosts();
      const sorted = [...allPosts].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setPosts(sorted);
    } catch (error) {
      console.error('Failed to load posts:', error);
      setPosts([]);
    }

    try {
      setUsers(getUsers());
    } catch (error) {
      console.error('Failed to load users:', error);
      setUsers([]);
    }

    try {
      setCurrentUser(getCurrentUser());
    } catch (error) {
      console.error('Failed to get current user:', error);
      setCurrentUser(null);
    }
  }, []);

  const handleDelete = (postId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?'
    );
    if (!confirmed) {
      return;
    }

    try {
      const allPosts = getPosts();
      const updated = allPosts.filter((p) => p.id !== postId);
      savePosts(updated);
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch (error) {
      console.error('Failed to delete post:', error);
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch (error) {
      console.error('Failed to format date:', error);
      return dateString;
    }
  };

  const recentPosts = posts.slice(0, 5);
  const adminCount = users.filter((u) => u.role === 'admin').length + 1;
  const regularCount = users.filter((u) => u.role === 'user').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Gradient Banner */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl p-8 mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-violet-200 mt-1">
          Welcome back, {currentUser?.displayName}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Posts"
          value={posts.length}
          icon="📝"
          color="indigo"
        />
        <StatCard
          title="Total Users"
          value={users.length + 1}
          icon="👥"
          color="green"
        />
        <StatCard
          title="Admins"
          value={adminCount}
          icon="👑"
          color="violet"
        />
        <StatCard
          title="Regular Users"
          value={regularCount}
          icon="📖"
          color="orange"
        />
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4 mb-8">
        <Link
          to="/write"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Write New Post
        </Link>
        <Link
          to="/users"
          className="bg-violet-600 text-white px-6 py-3 rounded-lg hover:bg-violet-700 transition-colors"
        >
          Manage Users
        </Link>
      </div>

      {/* Recent Posts */}
      <div>
        <h2 className="text-xl font-bold mb-4">Recent Posts</h2>

        {recentPosts.length === 0 ? (
          <p className="text-gray-500">No posts yet.</p>
        ) : (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-lg shadow-sm p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">{post.title}</h3>
                  <p className="text-sm text-gray-500">
                    {post.authorName} · {formatDate(post.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    to={`/edit/${post.id}`}
                    className="text-indigo-600 hover:text-indigo-800 transition-colors text-sm font-medium"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.id)}
                    className="text-red-600 hover:text-red-800 transition-colors text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
