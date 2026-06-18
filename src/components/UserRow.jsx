import React from 'react';
import PropTypes from 'prop-types';
import { getAvatar } from './Avatar';

const ROLE_BADGE = {
  admin: 'bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full text-xs font-medium',
  user: 'bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-xs font-medium',
};

/**
 * Formats a createdAt value into a locale date string.
 * Returns 'N/A' when the value is missing or produces an invalid date.
 * @param {string|number|null|undefined} createdAt
 * @returns {string}
 */
function formatDate(createdAt) {
  if (!createdAt) {
    return 'N/A';
  }
  try {
    const d = new Date(createdAt);
    if (Number.isNaN(d.getTime())) {
      return 'N/A';
    }
    return d.toLocaleDateString();
  } catch {
    return 'N/A';
  }
}

function UserRow({ user, onDelete, isCurrentUser = false, isDefaultAdmin = false }) {
  const deleteDisabled = isDefaultAdmin || isCurrentUser;

  const deleteTitle = isDefaultAdmin
    ? 'Default admin cannot be deleted'
    : isCurrentUser
      ? 'Cannot delete your own account'
      : 'Delete user';

  const handleDelete = () => {
    if (deleteDisabled) {
      return;
    }
    if (window.confirm('Are you sure?')) {
      onDelete(user.id);
    }
  };

  const badgeClass = ROLE_BADGE[user.role] || ROLE_BADGE.user;

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          {getAvatar(user.role)}
          <div>
            <p className="font-medium text-gray-900">{user.displayName}</p>
            <p className="text-gray-500 text-sm">@{user.username}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className={badgeClass}>{user.role}</span>
      </td>
      <td className="px-4 py-3 text-sm text-gray-500">
        {formatDate(user.createdAt)}
      </td>
      <td className="px-4 py-3 text-right">
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleteDisabled}
          title={deleteTitle}
          className={`text-sm font-medium rounded px-3 py-1 transition-colors ${
            deleteDisabled
              ? 'text-red-300 cursor-not-allowed'
              : 'text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-1'
          }`}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    displayName: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    createdAt: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  isCurrentUser: PropTypes.bool,
  isDefaultAdmin: PropTypes.bool,
};

export default UserRow;
