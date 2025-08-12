const ScheduledMessage = require('../models/ScheduledMessage');
const { getValidAccessToken, sendSlackMessage, getChannelsList } = require('../utils/slackUtils');
const { scheduleMessage, cancelScheduledMessage } = require('../services/scheduler');

/**
 * Get list of channels for the user's workspace
 * @route GET /api/messages/channels
 * @access Private
 */
const getChannels = async (req, res) => {
  try {
    const accessToken = await getValidAccessToken(req.user._id);
    const channels = await getChannelsList(accessToken);
    res.json(channels);
  } catch (error) {
    console.error('Get channels error:', error);
    res.status(500).json({ message: 'Failed to get channels', error: error.message });
  }
};

/**
 * Send a message immediately
 * @route POST /api/messages/send
 * @access Private
 */
const sendMessage = async (req, res) => {
  const { channelId, message } = req.body;

  if (!channelId || !message) {
    return res.status(400).json({ message: 'Channel ID and message are required' });
  }

  try {
    const accessToken = await getValidAccessToken(req.user._id);
    const result = await sendSlackMessage(accessToken, channelId, message);
    res.json({ success: true, result });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: 'Failed to send message', error: error.message });
  }
};

/**
 * Schedule a message for future delivery
 * @route POST /api/messages/schedule
 * @access Private
 */
const scheduleMessageController = async (req, res) => {
  const { channelId, message, scheduledTime } = req.body;

  if (!channelId || !message || !scheduledTime) {
    return res.status(400).json({ message: 'Channel ID, message, and scheduled time are required' });
  }

  try {
    // Parse scheduled time
    const scheduledDate = new Date(scheduledTime);

    // Validate scheduled time is in the future
    if (scheduledDate <= new Date()) {
      return res.status(400).json({ message: 'Scheduled time must be in the future' });
    }

    // Create scheduled message in database
    const scheduledMessage = await ScheduledMessage.create({
      userId: req.user._id,
      channelId,
      message,
      scheduledTime: scheduledDate,
      status: 'pending',
    });

    // Schedule the message
    scheduleMessage(
      scheduledMessage._id.toString(),
      scheduledDate,
      req.user._id.toString(),
      channelId,
      message
    );

    res.status(201).json(scheduledMessage);
  } catch (error) {
    console.error('Schedule message error:', error);
    res.status(500).json({ message: 'Failed to schedule message', error: error.message });
  }
};

/**
 * Get all scheduled messages for the user
 * @route GET /api/messages/scheduled
 * @access Private
 */
const getScheduledMessages = async (req, res) => {
  try {
    const messages = await ScheduledMessage.find({ userId: req.user._id }).sort({ scheduledTime: 1 });
    res.json(messages);
  } catch (error) {
    console.error('Get scheduled messages error:', error);
    res.status(500).json({ message: 'Failed to get scheduled messages', error: error.message });
  }
};

/**
 * Cancel a scheduled message
 * @route DELETE /api/messages/scheduled/:id
 * @access Private
 */
const cancelMessage = async (req, res) => {
  const { id } = req.params;

  try {
    // Find the message
    const message = await ScheduledMessage.findOne({ _id: id, userId: req.user._id });

    if (!message) {
      return res.status(404).json({ message: 'Scheduled message not found' });
    }

    // Check if message is already sent or cancelled
    if (message.status !== 'pending') {
      return res.status(400).json({ message: `Message cannot be cancelled (status: ${message.status})` });
    }

    // Cancel the scheduled job
    const cancelled = await cancelScheduledMessage(id);

    if (!cancelled) {
      // If job wasn't found in memory, just update the database
      message.status = 'cancelled';
      await message.save();
    }

    res.json({ success: true, message: 'Scheduled message cancelled' });
  } catch (error) {
    console.error('Cancel message error:', error);
    res.status(500).json({ message: 'Failed to cancel message', error: error.message });
  }
};

module.exports = {
  getChannels,
  sendMessage,
  scheduleMessageController,
  getScheduledMessages,
  cancelMessage
};