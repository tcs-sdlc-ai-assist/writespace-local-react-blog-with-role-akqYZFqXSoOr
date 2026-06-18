import React from 'react';
import PropTypes from 'prop-types';

/**
 * Returns an avatar JSX element based on the given role.
 * @param {string} role - The user role ('admin' | 'user').
 * @returns {JSX.Element} A styled avatar element.
 */
export function getAvatar(role) {
  if (role === 'admin') {
    return (
      <span className="w-8 h-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-sm font-medium">
        👑
      </span>
    );
  }

  return (
    <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-medium">
      📖
    </span>
  );
}

function Avatar({ role }) {
  return getAvatar(role);
}

Avatar.propTypes = {
  role: PropTypes.string,
};

export default Avatar;
