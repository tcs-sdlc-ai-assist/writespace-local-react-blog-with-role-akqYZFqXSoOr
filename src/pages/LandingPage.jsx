import React from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../utils/storage';

const FEATURES = [
  {
    icon: '🔐',
    title: 'Role-Based Access',
    description:
      'Admin and user roles with secure route guards and ownership controls.',
  },
  {
    icon: '✍️',
    title: 'Easy Blogging',
    description:
      'Create, edit, and manage blog posts with a clean, intuitive interface.',
  },
  {
    icon: '💾',
    title: 'Local Storage',
    description:
      'All data persists in your browser. No server required.',
  },
];

function LandingPage() {
  let posts = [];
  try {
    posts = getPosts().slice(0, 3);
  } catch (error) {
    console.error('Failed to load posts for landing page:', error);
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20 min-h-[60vh] flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white">WriteSpace</h1>
          <p className="text-xl text-white mt-4">
            Your personal blog platform with role-based access
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Why WriteSpace?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-lg transition-shadow"
              >
                <span className="text-4xl" role="img" aria-hidden="true">
                  {feature.icon}
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mt-2">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Latest Posts
          </h2>
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {posts.map((post) => {
                const excerpt =
                  post.content && post.content.length > 80
                    ? `${post.content.slice(0, 80)}...`
                    : post.content || '';

                return (
                  <div
                    key={post.id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-lg font-bold text-gray-800 truncate">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-2">{excerpt}</p>
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-block mt-4 text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
                    >
                      Read more →
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-center mt-8">
              No posts yet. Be the first to write!
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2024 WriteSpace. All rights reserved.</p>
          <div className="flex items-center justify-center gap-6 mt-4">
            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
