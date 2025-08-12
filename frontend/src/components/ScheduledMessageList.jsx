import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { getScheduledMessages, cancelMessage } from '../services/messageService';

const ScheduledMessageList = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  // Load scheduled messages when component mounts
  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      setIsLoading(true);
      const data = await getScheduledMessages();
      setMessages(data);
    } catch (error) {
      console.error('Error loading scheduled messages:', error);
      toast.error('Failed to load scheduled messages');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async (id) => {
    try {
      setCancellingId(id);
      await cancelMessage(id);
      toast.success('Message cancelled successfully');
      // Remove the cancelled message from the list
      setMessages(messages.filter(msg => msg._id !== id));
    } catch (error) {
      console.error('Error cancelling message:', error);
      toast.error('Failed to cancel message');
    } finally {
      setCancellingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center my-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <p className="text-gray-500">No scheduled messages found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Scheduled Messages</h2>
      
      <div className="space-y-4">
        {messages.map((message) => (
          <div key={message._id} className="border border-gray-200 p-4 rounded-md">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">Channel: {message.channelId}</p>
                <p className="mt-2 text-gray-700">{message.message}</p>
                <p className="mt-1 text-sm text-gray-500">
                  Scheduled for: {format(new Date(message.scheduledTime), 'PPpp')}
                </p>
              </div>
              <button
                onClick={() => handleCancel(message._id)}
                disabled={cancellingId === message._id}
                className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 text-sm"
              >
                {cancellingId === message._id ? 'Cancelling...' : 'Cancel'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScheduledMessageList;