import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { isAuthenticated } from './utils/auth';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import PublicNavbar from './components/PublicNavbar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Home from './pages/Home';
import ReadBlog from './pages/ReadBlog';
import WriteBlog from './pages/WriteBlog';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';

/**
 * Root application component for WriteSpace MVP.
 * Renders the appropriate navbar based on auth state and current route,
 * and defines all application routes.
 * @returns {JSX.Element} The rendered application.
 */
function App() {
  const location = useLocation();

  const publicRoutes = ['/', '/login', '/register'];
  const isPublicRoute = publicRoutes.includes(location.pathname);
  const authed = isAuthenticated();

  return (
    <div className="min-h-screen bg-gray-50">
      {!authed && isPublicRoute && <PublicNavbar />}
      {authed && <Navbar />}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/blogs" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/blog/:id" element={<ProtectedRoute><ReadBlog /></ProtectedRoute>} />
        <Route path="/write" element={<ProtectedRoute><WriteBlog /></ProtectedRoute>} />
        <Route path="/edit/:id" element={<ProtectedRoute><WriteBlog /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute role="admin"><UserManagement /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default App;
