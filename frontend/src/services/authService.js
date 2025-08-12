import api from './api';

/**
 * Get the Slack OAuth URL for authentication
 * @returns Promise with the Slack OAuth URL
 */
export const getSlackAuthUrl = async () => {
  try {
    const response = await api.get('/auth/slack');
    return response.data.url;
  } catch (error) {
    console.error('Error getting Slack auth URL:', error);
    throw error;
  }
};

/**
 * Get the current user's profile
 * @returns Promise with the user data
 */
export const getCurrentUser = async () => {
  try {
    const response = await api.get('/auth/me');
    return response.data;
  } catch (error) {
    console.error('Error getting current user:', error);
    throw error;
  }
};

/**
 * Handle the OAuth callback by extracting the token from the URL
 * @returns The extracted token or null if not found
 */
export const handleOAuthCallback = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  
  if (token) {
    // Store the token in localStorage
    localStorage.setItem('token', token);
    return token;
  }
  
  return null;
};

/**
 * Check if the user is authenticated
 * @returns Boolean indicating if the user is authenticated
 */
export const isAuthenticated = () => {
  return localStorage.getItem('token') !== null;
};

/**
 * Logout the user by removing the token
 */
export const logout = () => {
  localStorage.removeItem('token');
  window.location.href = '/';
};