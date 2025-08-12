import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { authState } = useAuth();
  const { isAuthenticated } = authState;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Welcome to Slack Connect</h1>
        <p className="text-xl mb-8">
          Schedule and send messages to your Slack workspace with ease.
        </p>
        
        {isAuthenticated ? (
          <div className="space-y-4">
            <p className="text-lg">You're connected to Slack!</p>
            <div className="flex justify-center space-x-4">
              <Link 
                to="/dashboard" 
                className="bg-blue-500 text-white py-2 px-6 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Go to Dashboard
              </Link>
              <Link 
                to="/messages" 
                className="bg-green-500 text-white py-2 px-6 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Manage Messages
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-lg">
              Connect your Slack workspace to get started.
            </p>
            <Link 
              to="/login" 
              className="inline-block bg-blue-500 text-white py-3 px-8 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-lg"
            >
              Connect to Slack
            </Link>
          </div>
        )}
        
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Send Messages</h2>
            <p className="text-gray-600">
              Send messages to any channel in your Slack workspace instantly.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Schedule for Later</h2>
            <p className="text-gray-600">
              Schedule messages to be sent at a specific date and time.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Manage Messages</h2>
            <p className="text-gray-600">
              View and cancel your scheduled messages anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;