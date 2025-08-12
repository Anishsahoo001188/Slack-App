const User = require('../models/User');
const { exchangeCodeForToken } = require('../utils/slackUtils');
const { generateToken, calculateTokenExpiration } = require('../utils/tokenUtils');

/**
 * Generate Slack OAuth URL
 * @route GET /api/auth/slack
 * @access Public
 */
const getSlackAuthUrl = (req, res) => {
  const scopes = [
    'channels:read',
    'channels:write',
    'chat:write',
    'groups:read',
    'groups:write',
  ].join(',');

  const slackAuthUrl = `https://slack.com/oauth/v2/authorize?client_id=${process.env.SLACK_CLIENT_ID}&scope=${scopes}&redirect_uri=${process.env.SLACK_REDIRECT_URI}`;

  res.json({ url: slackAuthUrl });
};

/**
 * Handle Slack OAuth callback
 * @route GET /api/auth/slack/callback
 * @access Public
 */
const slackCallback = async (req, res) => {
  const { code } = req.query;

  if (!code) {
    return res.status(400).json({ message: 'Authorization code is required' });
  }

  try {
    // Exchange code for token
    const {
      accessToken,
      refreshToken,
      expiresIn,
      teamId,
      teamName,
      userId,
    } = await exchangeCodeForToken(code);

    // Calculate token expiration date
    const tokenExpiresAt = calculateTokenExpiration(expiresIn);

    // Check if user already exists
    let user = await User.findOne({ slackUserId: userId });

    if (user) {
      // Update existing user
      user.accessToken = accessToken;
      user.refreshToken = refreshToken;
      user.tokenExpiresAt = tokenExpiresAt;
      user.slackTeamName = teamName;
      await user.save();
    } else {
      // Create new user
      user = await User.create({
        slackUserId: userId,
        slackTeamId: teamId,
        slackTeamName: teamName,
        accessToken,
        refreshToken,
        tokenExpiresAt,
      });
    }

    // Generate JWT token
    const token = generateToken(user);

    // Redirect to frontend with token
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/auth/callback?token=${token}`);
  } catch (error) {
    console.error('Slack callback error:', error);
    res.status(500).json({ message: 'Authentication failed', error: error.message });
  }
};

/**
 * Get current user profile
 * @route GET /api/auth/me
 * @access Private
 */
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-accessToken -refreshToken');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getSlackAuthUrl,
  slackCallback,
  getCurrentUser
};