import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout, isAdmin } from '../utils/auth';
import { getAvatar } from './Avatar';

/**
 * Authenticated navigation bar for WriteSpace MVP.
 * Renders a sticky top navbar with logo, nav links, avatar chip, and logout.
 * Returns null when no user session exists.
 */
function Navbar() {
  const user = getCurrentUser();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  if (!user) {
    return null;
  }

  const pathname = location.pathname;

  const navLinks = [
    { to: '/blogs', label: 'All Blogs' },
    { to: '/write', label: 'Write' },
  ];

  if (isAdmin()) {
    navLinks.push({ to: '/users', label: 'Users' });
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  function getLinkClassName(to) {
    if (pathname === to) {
      return 'text-indigo-600 font-semibold';
    }
    return 'text-gray-600 hover:text-indigo-600';
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: Logo */}
          <Link to="/blogs" className="text-xl font-bold text-indigo-600">
            WriteSpace
          </Link>

          {/* Center: Desktop nav links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={getLinkClassName(link.to)}
                aria-current={pathname === link.to ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Avatar chip + Logout (desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {getAvatar(user.role)}
              <span className="text-sm font-medium text-gray-700">
                {user.displayName}
              </span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="text-gray-500 hover:text-red-600 transition-colors"
            >
              Logout
            </button>
          </div>

          {/* Mobile: Hamburger button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            <svg
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile: Dropdown menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100">
          <div className="px-4 py-3 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block px-3 py-2 rounded-md text-base font-medium ${getLinkClassName(link.to)}`}
                aria-current={pathname === link.to ? 'page' : undefined}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center space-x-2 px-3 py-2">
              {getAvatar(user.role)}
              <span className="text-sm font-medium text-gray-700">
                {user.displayName}
              </span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-500 hover:text-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

Navbar.propTypes = {};

export default Navbar;
