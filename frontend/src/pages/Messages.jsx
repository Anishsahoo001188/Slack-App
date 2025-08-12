import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MessageForm from '../components/MessageForm';
import ScheduledMessageList from '../components/ScheduledMessageList';

const Messages = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(
    location.pathname === '/messages/new' ? 'new' : 'scheduled'
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Messages</h1>
        <Link 
          to="/dashboard" 
          className="text-blue-500 hover:text-blue-700"
        >
          Back to Dashboard
        </Link>
      </div>
      
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('new')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'new' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              New Message
            </button>
            <button
              onClick={() => setActiveTab('scheduled')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'scheduled' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            >
              Scheduled Messages
            </button>
          </nav>
        </div>
      </div>
      
      {activeTab === 'new' ? (
        <MessageForm />
      ) : (
        <ScheduledMessageList />
      )}
    </div>
  );
};

export default Messages;