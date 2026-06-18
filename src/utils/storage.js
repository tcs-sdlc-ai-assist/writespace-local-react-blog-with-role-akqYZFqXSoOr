/**
 * localStorage helper module for WriteSpace MVP.
 * Provides read/write/clear helpers for posts, users, and session data.
 * Pure JS — no frameworks, no imports.
 */

const POSTS_KEY = 'writespace_posts';
const USERS_KEY = 'writespace_users';
const SESSION_KEY = 'writespace_session';

/**
 * Reads the posts array from localStorage.
 * @returns {Array<Object>} The stored posts, or an empty array on error / missing data.
 */
export function getPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to get posts from localStorage:', error);
    return [];
  }
}

/**
 * Saves the posts array to localStorage.
 * @param {Array<Object>} posts - The posts array to persist.
 */
export function savePosts(posts) {
  try {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  } catch (error) {
    console.error('Failed to save posts to localStorage:', error);
  }
}

/**
 * Reads the users array from localStorage.
 * @returns {Array<Object>} The stored users, or an empty array on error / missing data.
 */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to get users from localStorage:', error);
    return [];
  }
}

/**
 * Saves the users array to localStorage.
 * @param {Array<Object>} users - The users array to persist.
 */
export function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Failed to save users to localStorage:', error);
  }
}

/**
 * Reads the current session object from localStorage.
 * @returns {Object|null} The stored session object, or null on error / missing data.
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.error('Failed to get session from localStorage:', error);
    return null;
  }
}

/**
 * Saves the session object to localStorage.
 * @param {Object} session - The session object to persist.
 */
export function saveSession(session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    console.error('Failed to save session to localStorage:', error);
  }
}

/**
 * Removes the session entry from localStorage (logs the user out).
 */
export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Failed to clear session from localStorage:', error);
  }
}
