import React from 'react';
import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { isAuthenticated, isAdmin } from '../utils/auth';

/**
 * Route guard component for WriteSpace MVP.
 * Redirects unauthenticated users to /login and
 * non-admin users away from admin-only routes.
 * @param {Object} props
 * @param {React.ReactNode} props.children - The protected content to render.
 * @param {string} [props.role] - Required role to access the route (e.g. 'admin').
 * @returns {JSX.Element} The children if authorised, or a Navigate redirect.
 */
function ProtectedRoute({ children, role }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'admin' && !isAdmin()) {
    return <Navigate to="/blogs" replace />;
  }

  return <>{children}</>;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  role: PropTypes.string,
};

export default ProtectedRoute;
