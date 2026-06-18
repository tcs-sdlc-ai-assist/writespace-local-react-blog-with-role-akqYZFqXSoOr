import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPosts, savePosts } from '../utils/storage';
import { getCurrentUser } from '../utils/auth';

function WriteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    try {
      const currentUser = getCurrentUser();
      const posts = getPosts();
      const post = posts.find((p) => p.id === id);

      if (!post) {
        navigate('/blogs');
        return;
      }

      if (currentUser?.role !== 'admin' && currentUser?.userId !== post.authorId) {
        navigate('/blogs');
        return;
      }

      setTitle(post.title);
      setContent(post.content);
    } catch (err) {
      console.error('Failed to load post for editing:', err);
      navigate('/blogs');
    }
  }, [id, isEditMode, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    try {
      const currentUser = getCurrentUser();
      const posts = getPosts();

      if (isEditMode) {
        const postIndex = posts.findIndex((p) => p.id === id);
        if (postIndex === -1) {
          navigate('/blogs');
          return;
        }

        posts[postIndex] = {
          ...posts[postIndex],
          title: title.trim(),
          content: content.trim(),
        };

        savePosts(posts);
        navigate('/blog/' + id);
      } else {
        const newPost = {
          id: crypto.randomUUID(),
          title: title.trim(),
          content: content.trim(),
          createdAt: new Date().toISOString(),
          authorId: currentUser.userId,
          authorName: currentUser.displayName,
        };

        posts.push(newPost);
        savePosts(posts);
        navigate('/blogs');
      }
    } catch (err) {
      console.error('Failed to save post:', err);
      setError('Failed to save post. Please try again.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        {isEditMode ? 'Edit Post' : 'Write New Post'}
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <input
            type="text"
            placeholder="Post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 text-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div className="mb-2">
          <textarea
            placeholder="Write your content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 min-h-[300px] focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <p className="text-sm text-gray-400 text-right mb-6">
          {content.length} characters
        </p>

        {error && (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        )}

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            {isEditMode ? 'Save' : 'Publish'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default WriteBlog;
