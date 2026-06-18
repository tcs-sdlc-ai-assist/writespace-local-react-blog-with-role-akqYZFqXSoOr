/**
 * Authentication helper module for WriteSpace MVP.
 * Handles login, registration, logout, and session inspection.
 * Pure JS — no JSX.
 */

import { getUsers, saveUsers, getSession, saveSession, clearSession } from './storage';

/**
 * Attempts to log a user in with the given credentials.
 * Checks the hard-coded admin account first, then registered users.
 * On success, saves a session and returns the session object.
 * @param {string} username - The username to authenticate.
 * @param {string} password - The password to authenticate.
 * @returns {Object|null} The session object on success, or null on failure.
 */
export function login(username, password) {
  if (username === 'admin' && password === 'adminpass') {
    const session = {
      userId: 'uuid-admin',
      username: 'admin',
      displayName: 'Admin',
      role: 'admin',
    };
    saveSession(session);
    return session;
  }

  const users = getUsers();
  const matched = users.find(
    (user) => user.username === username && user.password === password
  );

  if (matched) {
    const session = {
      userId: matched.id,
      username: matched.username,
      displayName: matched.displayName,
      role: matched.role,
    };
    saveSession(session);
    return session;
  }

  return null;
}

/**
 * Registers a new user account.
 * Validates that all fields are non-empty and that the username is unique
 * (not 'admin' and not already taken by an existing user).
 * On success, saves the new user, creates a session, and returns the session object.
 * @param {string} displayName - The display name for the new user.
 * @param {string} username - The desired username (must be unique).
 * @param {string} password - The password for the new account.
 * @returns {Object|null} The session object on success, or null on validation failure.
 */
export function register(displayName, username, password) {
  if (!displayName || !username || !password) {
    return null;
  }

  if (username === 'admin') {
    return null;
  }

  const users = getUsers();
  const taken = users.some((user) => user.username === username);

  if (taken) {
    return null;
  }

  const newUser = {
    id: crypto.randomUUID(),
    displayName,
    username,
    password,
    role: 'user',
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  const session = {
    userId: newUser.id,
    username: newUser.username,
    displayName: newUser.displayName,
    role: newUser.role,
  };
  saveSession(session);
  return session;
}

/**
 * Logs the current user out by clearing the stored session.
 */
export function logout() {
  clearSession();
}

/**
 * Checks whether a user session currently exists.
 * @returns {boolean} True if a session is active, false otherwise.
 */
export function isAuthenticated() {
  return !!getSession();
}

/**
 * Checks whether the current session belongs to an admin user.
 * @returns {boolean} True if the current user has the 'admin' role, false otherwise.
 */
export function isAdmin() {
  return getSession()?.role === 'admin';
}

/**
 * Returns the current session object, or null if no session exists.
 * @returns {Object|null} The current session object.
 */
export function getCurrentUser() {
  return getSession();
}
