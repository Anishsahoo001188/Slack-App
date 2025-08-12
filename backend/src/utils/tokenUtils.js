const jwt = require('jsonwebtoken');

/**
 * Generate a JWT token for a user
 * @param user User object
 * @returns JWT token
 */
const generateToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

/**
 * Calculate token expiration date based on expires_in seconds
 * @param expiresIn Expiration time in seconds
 * @returns Date object representing expiration time
 */
const calculateTokenExpiration = (expiresIn) => {
  const expirationDate = new Date();
  expirationDate.setSeconds(expirationDate.getSeconds() + expiresIn);
  return expirationDate;
};

/**
 * Check if a token is expired or about to expire (within 5 minutes)
 * @param expiresAt Token expiration date
 * @returns Boolean indicating if token is expired or about to expire
 */
const isTokenExpired = (expiresAt) => {
  const now = new Date();
  const fiveMinutesFromNow = new Date(now.getTime() + 5 * 60 * 1000); // 5 minutes buffer
  return expiresAt <= fiveMinutesFromNow;
};

module.exports = {
  generateToken,
  calculateTokenExpiration,
  isTokenExpired
};