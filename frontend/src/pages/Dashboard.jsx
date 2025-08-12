import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { authState } = useAuth();
  const { user, isLoading } = authState;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Workspace Information</h2>
        {user ? (
          <div className="space-y-2">
            <p><span className="font-medium">Team Name:</span> {user.slackTeamName}</p>
            <p><span className="font-medium">Team ID:</span> {user.slackTeamId}</p>
            <p><span className="font-medium">User ID:</span> {user.slackUserId}</p>
          </div>
        ) : (
          <p className="text-gray-500">No workspace information available.</p>
        )}
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-4">
            <Link 
              to="/messages/new" 
              className="block w-full bg-blue-500 text-white text-center py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Send a Message
            </Link>
            <Link 
              to="/messages" 
              className="block w-full bg-green-500 text-white text-center py-2 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              View Scheduled Messages
            </Link>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Usage Tips</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Use the <strong>Send a Message</strong> feature to send messages immediately or schedule them for later.</li>
            <li>View and manage your scheduled messages in the <strong>Scheduled Messages</strong> section.</li>
            <li>Messages will be sent from your Slack account to the selected channel.</li>
            <li>You can cancel scheduled messages anytime before they're sent.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;