import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../utils/storage';
import { getCurrentUser } from '../utils/auth';
import BlogCard from '../components/BlogCard';

function Home() {
  const [posts, setPosts] = useState([]);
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
      setCurrentUser(getCurrentUser());
    } catch (error) {
      console.error('Failed to get current user:', error);
      setCurrentUser(null);
    }
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">All Blog Posts</h1>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-gray-500 text-lg mb-6">
            No posts yet. Start writing!
          </p>
          <Link
            to="/write"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Write Your First Post
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <BlogCard
              post={post}
              index={index}
              currentUser={currentUser}
              key={post.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
