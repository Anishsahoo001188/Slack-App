import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { getSlackAuthUrl } from '../services/authService';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [slackUrl, setSlackUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { authState } = useAuth();
  const { isAuthenticated } = authState;

  useEffect(() => {
    const fetchSlackUrl = async () => {
      try {
        const url = await getSlackAuthUrl();
        setSlackUrl(url);
        setIsLoading(false);
      } catch (err) {
        console.error('Error fetching Slack auth URL:', err);
        setError('Failed to load Slack authentication. Please try again later.');
        setIsLoading(false);
      }
    };

    fetchSlackUrl();
  }, []);

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Connect to Slack</h1>
        
        {isLoading ? (
          <div className="flex justify-center my-8">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="text-center">
            <p className="mb-6">
              Click the button below to connect your Slack workspace. You'll be redirected to Slack to authorize this application.
            </p>
            
            <a 
              href={slackUrl}
              className="inline-flex items-center justify-center bg-[#4A154B] text-white py-3 px-6 rounded-md hover:bg-[#611f64] focus:outline-none focus:ring-2 focus:ring-[#4A154B] focus:ring-offset-2 w-full"
            >
              <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 15a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0-6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm6 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm6 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm-6 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm6 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm-6 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm-6 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm12 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
              </svg>
              Connect with Slack
            </a>
            
            <p className="mt-4 text-sm text-gray-500">
              We'll only request the permissions needed to send messages to your workspace.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;