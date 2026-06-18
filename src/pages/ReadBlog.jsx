import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPosts, savePosts } from '../utils/storage';
import { getCurrentUser } from '../utils/auth';
import { getAvatar } from '../components/Avatar';

function ReadBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    try {
      const allPosts = getPosts();
      const found = allPosts.find((p) => p.id === id);
      if (found) {
        setPost(found);
      } else {
        setNotFound(true);
      }
    } catch (error) {
      console.error('Failed to load post:', error);
      setNotFound(true);
    }

    try {
      setCurrentUser(getCurrentUser());
    } catch (error) {
      console.error('Failed to get current user:', error);
      setCurrentUser(null);
    }
  }, [id]);

  const canEdit =
    currentUser?.role === 'admin' || currentUser?.userId === post?.authorId;

  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?'
    );
    if (!confirmed) {
      return;
    }

    try {
      const allPosts = getPosts();
      const updated = allPosts.filter((p) => p.id !== id);
      savePosts(updated);
      navigate('/blogs');
    } catch (error) {
      console.error('Failed to delete post:', error);
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch (error) {
      console.error('Failed to format date:', error);
      return dateString;
    }
  };

  if (notFound) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center py-16">
          <p className="text-gray-500 text-lg mb-6">Post not found</p>
          <Link
            to="/blogs"
            className="text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            ← Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <p className="text-gray-500">Loading…</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        to="/blogs"
        className="text-indigo-600 hover:text-indigo-800 transition-colors inline-block mb-6"
      >
        ← Back to Blogs
      </Link>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

      <div className="flex items-center gap-3 text-gray-500 mb-6">
        {getAvatar(post.authorName === 'Admin' ? 'admin' : 'user')}
        <span>
          {post.authorName} · {formatDate(post.createdAt)}
        </span>
      </div>

      {canEdit && (
        <div className="flex items-center gap-3 mb-8">
          <Link
            to={`/edit/${post.id}`}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      )}

      <div className="text-gray-700 leading-relaxed mt-8 whitespace-pre-wrap">
        {post.content}
      </div>
    </div>
  );
}

export default ReadBlog;
