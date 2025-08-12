import api from './api';

/**
 * Get list of channels for the user's workspace
 * @returns Promise with array of channels
 */
export const getChannels = async () => {
  try {
    const response = await api.get('/messages/channels');
    return response.data;
  } catch (error) {
    console.error('Error getting channels:', error);
    throw error;
  }
};

/**
 * Send a message immediately
 * @param channelId Slack channel ID
 * @param message Message text
 * @returns Promise with the result
 */
export const sendMessage = async (channelId, message) => {
  try {
    const response = await api.post('/messages/send', { channelId, message });
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

/**
 * Schedule a message for future delivery
 * @param channelId Slack channel ID
 * @param message Message text
 * @param scheduledTime Date and time to send the message
 * @returns Promise with the scheduled message
 */
export const scheduleMessage = async (
  channelId,
  message,
  scheduledTime
) => {
  try {
    const response = await api.post('/messages/schedule', {
      channelId,
      message,
      scheduledTime: scheduledTime.toISOString(),
    });
    return response.data;
  } catch (error) {
    console.error('Error scheduling message:', error);
    throw error;
  }
};

/**
 * Get all scheduled messages for the user
 * @returns Promise with array of scheduled messages
 */
export const getScheduledMessages = async () => {
  try {
    const response = await api.get('/messages/scheduled');
    return response.data;
  } catch (error) {
    console.error('Error getting scheduled messages:', error);
    throw error;
  }
};

/**
 * Cancel a scheduled message
 * @param id Scheduled message ID
 * @returns Promise with the result
 */
export const cancelMessage = async (id) => {
  try {
    const response = await api.delete(`/messages/scheduled/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error cancelling message:', error);
    throw error;
  }
};