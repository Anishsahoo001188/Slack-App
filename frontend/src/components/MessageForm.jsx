import { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import { getChannels, sendMessage, scheduleMessage } from '../services/messageService';

const MessageForm = () => {
  const [channels, setChannels] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState('');
  const [messageText, setMessageText] = useState('');
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledTime, setScheduledTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingChannels, setIsLoadingChannels] = useState(true);

  // Load channels when component mounts
  useEffect(() => {
    const loadChannels = async () => {
      try {
        const channelData = await getChannels();
        setChannels(channelData);
        setIsLoadingChannels(false);
      } catch (error) {
        console.error('Error loading channels:', error);
        toast.error('Failed to load channels');
        setIsLoadingChannels(false);
      }
    };

    loadChannels();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedChannel) {
      toast.error('Please select a channel');
      return;
    }
    
    if (!messageText.trim()) {
      toast.error('Please enter a message');
      return;
    }

    setIsLoading(true);
    
    try {
      if (isScheduled && scheduledTime) {
        // Ensure scheduled time is in the future
        const now = new Date();
        if (scheduledTime <= now) {
          toast.error('Scheduled time must be in the future');
          setIsLoading(false);
          return;
        }
        
        // Schedule the message
        await scheduleMessage(selectedChannel, messageText, scheduledTime);
        toast.success('Message scheduled successfully');
      } else {
        // Send the message immediately
        await sendMessage(selectedChannel, messageText);
        toast.success('Message sent successfully');
      }
      
      // Reset form
      setMessageText('');
      setIsScheduled(false);
      setScheduledTime(new Date());
    } catch (error) {
      console.error('Error sending/scheduling message:', error);
      toast.error('Failed to send/schedule message');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Send a Message</h2>
      
      {isLoadingChannels ? (
        <div className="flex justify-center my-4">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="channel" className="block text-sm font-medium text-gray-700 mb-1">
              Channel
            </label>
            <select
              id="channel"
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select a channel</option>
              {channels.map((channel) => (
                <option key={channel.id} value={channel.id}>
                  {channel.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              id="message"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              required
            />
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="schedule"
              checked={isScheduled}
              onChange={(e) => setIsScheduled(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="schedule" className="text-sm font-medium text-gray-700">
              Schedule for later
            </label>
          </div>
          
          {isScheduled && (
            <div>
              <label htmlFor="scheduledTime" className="block text-sm font-medium text-gray-700 mb-1">
                Schedule Time
              </label>
              <DatePicker
                id="scheduledTime"
                selected={scheduledTime}
                onChange={(date) => setScheduledTime(date)}
                showTimeSelect
                timeFormat="HH:mm"
                timeIntervals={15}
                dateFormat="MMMM d, yyyy h:mm aa"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                minDate={new Date()}
              />
            </div>
          )}
          
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            ) : isScheduled ? 'Schedule Message' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  );
};

export default MessageForm;