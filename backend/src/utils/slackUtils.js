const axios = require('axios');
const User = require('../models/User');
const { isTokenExpired, calculateTokenExpiration } = require('./tokenUtils');

/**
 * Exchange authorization code for access token
 * @param code Authorization code from Slack OAuth
 * @returns Object containing access token, refresh token, and other details
 */
const exchangeCodeForToken = async (code) => {
  try {
    const response = await axios.post('https://slack.com/api/oauth.v2.access', null, {
      params: {
        client_id: process.env.SLACK_CLIENT_ID,
        client_secret: process.env.SLACK_CLIENT_SECRET,
        code,
        redirect_uri: process.env.SLACK_REDIRECT_URI,
      },
    });

    if (!response.data.ok) {
      throw new Error(response.data.error || 'Failed to exchange code for token');
    }

    return {
      accessToken: response.data.access_token,
      refreshToken: response.data.refresh_token,
      expiresIn: response.data.expires_in,
      teamId: response.data.team.id,
      teamName: response.data.team.name,
      userId: response.data.authed_user.id,
    };
  } catch (error) {
    console.error('Error exchanging code for token:', error);
    throw error;
  }
};

/**
 * Refresh an expired access token
 * @param user User object containing refresh token
 * @returns Updated user object with new access token
 */
const refreshAccessToken = async (user) => {
  try {
    const response = await axios.post('https://slack.com/api/oauth.v2.access', null, {
      params: {
        client_id: process.env.SLACK_CLIENT_ID,
        client_secret: process.env.SLACK_CLIENT_SECRET,
        grant_type: 'refresh_token',
        refresh_token: user.refreshToken,
      },
    });

    if (!response.data.ok) {
      throw new Error(response.data.error || 'Failed to refresh token');
    }

    // Update user with new tokens
    user.accessToken = response.data.access_token;
    
    // If a new refresh token is provided, update it
    if (response.data.refresh_token) {
      user.refreshToken = response.data.refresh_token;
    }
    
    user.tokenExpiresAt = calculateTokenExpiration(response.data.expires_in);
    await user.save();

    return user;
  } catch (error) {
    console.error('Error refreshing access token:', error);
    throw error;
  }
};

/**
 * Get a valid access token for a user, refreshing if necessary
 * @param userId User ID
 * @returns Valid access token
 */
const getValidAccessToken = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  // Check if token is expired or about to expire
  if (isTokenExpired(user.tokenExpiresAt)) {
    const updatedUser = await refreshAccessToken(user);
    return updatedUser.accessToken;
  }

  return user.accessToken;
};

/**
 * Send a message to a Slack channel
 * @param accessToken Slack access token
 * @param channelId Slack channel ID
 * @param message Message text
 * @returns Response from Slack API
 */
const sendSlackMessage = async (accessToken, channelId, message) => {
  try {
    const response = await axios.post(
      'https://slack.com/api/chat.postMessage',
      {
        channel: channelId,
        text: message,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.data.ok) {
      throw new Error(response.data.error || 'Failed to send message');
    }

    return response.data;
  } catch (error) {
    console.error('Error sending Slack message:', error);
    throw error;
  }
};

/**
 * Get list of channels for a workspace
 * @param accessToken Slack access token
 * @returns Array of channels
 */
const getChannelsList = async (accessToken) => {
  try {
    const response = await axios.get('https://slack.com/api/conversations.list', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params: {
        types: 'public_channel,private_channel',
        exclude_archived: true,
      },
    });

    if (!response.data.ok) {
      throw new Error(response.data.error || 'Failed to get channels list');
    }

    return response.data.channels;
  } catch (error) {
    console.error('Error getting channels list:', error);
    throw error;
  }
};

module.exports = {
  exchangeCodeForToken,
  refreshAccessToken,
  getValidAccessToken,
  sendSlackMessage,
  getChannelsList
};