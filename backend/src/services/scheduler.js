const { CronJob } = require('cron');
const ScheduledMessage = require('../models/ScheduledMessage');
const { getValidAccessToken, sendSlackMessage } = require('../utils/slackUtils');

// Store active jobs in memory
const activeJobs = new Map();

/**
 * Schedule a message to be sent at a specific time
 * @param messageId ID of the scheduled message
 * @param scheduledTime Time to send the message
 * @param userId User ID
 * @param channelId Channel ID
 * @param message Message text
 */
const scheduleMessage = (messageId, scheduledTime, userId, channelId, message) => {
  // Create a cron job to send the message at the scheduled time
  const job = new CronJob(scheduledTime, async () => {
    try {
      // Get a valid access token
      const accessToken = await getValidAccessToken(userId);
      
      // Send the message to Slack
      await sendSlackMessage(accessToken, channelId, message);
      
      // Update the message status to 'sent'
      await ScheduledMessage.findByIdAndUpdate(messageId, { status: 'sent' });
      
      // Remove the job from active jobs
      activeJobs.delete(messageId);
    } catch (error) {
      console.error(`Error sending scheduled message ${messageId}:`, error);
      
      // Update the message status to reflect the error
      await ScheduledMessage.findByIdAndUpdate(messageId, { 
        status: 'error',
        error: error.message
      });
    }
  });
  
  // Start the job
  job.start();
  
  // Store the job in memory
  activeJobs.set(messageId, job);
  
  console.log(`Scheduled message ${messageId} for ${scheduledTime}`);
};

/**
 * Cancel a scheduled message
 * @param messageId ID of the scheduled message
 */
const cancelScheduledMessage = async (messageId) => {
  // Get the job from active jobs
  const job = activeJobs.get(messageId);
  
  if (job) {
    // Stop the job
    job.stop();
    
    // Remove the job from active jobs
    activeJobs.delete(messageId);
    
    // Update the message status to 'cancelled'
    await ScheduledMessage.findByIdAndUpdate(messageId, { status: 'cancelled' });
    
    console.log(`Cancelled scheduled message ${messageId}`);
    return true;
  }
  
  return false;
};

/**
 * Initialize the scheduler by loading pending messages from the database
 */
const initScheduler = async () => {
  try {
    // Get all pending messages
    const pendingMessages = await ScheduledMessage.find({ status: 'pending' });
    
    console.log(`Loading ${pendingMessages.length} pending messages`);
    
    // Schedule each message
    pendingMessages.forEach((message) => {
      // Only schedule messages that are in the future
      if (message.scheduledTime > new Date()) {
        scheduleMessage(
          message._id.toString(),
          message.scheduledTime,
          message.userId.toString(),
          message.channelId,
          message.message
        );
      } else {
        // Mark messages that are in the past as 'missed'
        ScheduledMessage.findByIdAndUpdate(message._id, { status: 'missed' }).catch(console.error);
      }
    });
    
    console.log('Scheduler initialized');
  } catch (error) {
    console.error('Error initializing scheduler:', error);
  }
};

module.exports = {
  scheduleMessage,
  cancelScheduledMessage,
  initScheduler
};