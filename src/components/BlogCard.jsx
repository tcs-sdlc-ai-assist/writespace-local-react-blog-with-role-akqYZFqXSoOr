import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getAvatar } from './Avatar';

const BORDER_COLORS = [
  'border-indigo-500',
  'border-purple-500',
  'border-pink-500',
  'border-orange-500',
  'border-teal-500',
  'border-green-500',
];

function BlogCard({ post, index, currentUser }) {
  const borderColor = BORDER_COLORS[index % BORDER_COLORS.length];
  const excerpt =
    post.content && post.content.length > 100
      ? `${post.content.slice(0, 100)}...`
      : post.content || '';
  const formattedDate = new Date(post.createdAt).toLocaleDateString();
  const avatarRole = post.authorName === 'Admin' ? 'admin' : 'user';
  const canEdit =
    currentUser?.role === 'admin' || currentUser?.userId === post.authorId;

  return (
    <div className={`border-t-4 ${borderColor} bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 relative`}>
      <Link
        to={`/blog/${post.id}`}
        className="absolute inset-0 z-0"
        aria-label={`Read ${post.title}`}
      />

      <h3 className="text-lg font-bold text-gray-800 truncate">{post.title}</h3>

      <p className="text-gray-600 text-sm mt-2">{excerpt}</p>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          {getAvatar(avatarRole)}
          <span className="text-sm text-gray-700 font-medium">
            {post.authorName}
          </span>
          <span className="text-xs text-gray-400">{formattedDate}</span>
        </div>

        {canEdit && (
          <Link
            to={`/edit/${post.id}`}
            className="relative z-10 text-gray-400 hover:text-indigo-600 transition-colors"
            aria-label={`Edit ${post.title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}

BlogCard.propTypes = {
  post: PropTypes.object,
  index: PropTypes.number,
  currentUser: PropTypes.object,
};

export default BlogCard;
