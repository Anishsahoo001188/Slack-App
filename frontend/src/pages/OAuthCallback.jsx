import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { handleOAuthCallback } from '../services/authService';

const OAuthCallback = () => {
  const [isProcessing, setIsProcessing] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const processCallback = () => {
      try {
        // Extract token from URL and store it
        const token = handleOAuthCallback();
        
        if (token) {
          setSuccess(true);
        } else {
          // Check for error in URL
          const urlParams = new URLSearchParams(window.location.search);
          const errorParam = urlParams.get('error');
          
          if (errorParam) {
            setError(`Authentication failed: ${errorParam}`);
          } else {
            setError('Authentication failed. No token received.');
          }
        }
      } catch (err) {
        console.error('Error processing OAuth callback:', err);
        setError('An unexpected error occurred during authentication.');
      } finally {
        setIsProcessing(false);
      }
    };

    processCallback();
  }, []);

  // Redirect to dashboard on success
  if (success) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
        {isProcessing ? (
          <>
            <h1 className="text-2xl font-bold mb-6">Connecting to Slack</h1>
            <div className="flex justify-center my-8">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
            <p>Please wait while we complete the authentication process...</p>
          </>
        ) : error ? (
          <>
            <h1 className="text-2xl font-bold mb-6 text-red-500">Authentication Failed</h1>
            <p className="mb-6">{error}</p>
            <a 
              href="/login" 
              className="inline-block bg-blue-500 text-white py-2 px-6 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Try Again
            </a>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold mb-6 text-green-500">Authentication Successful</h1>
            <p className="mb-6">You have successfully connected to Slack!</p>
            <p>Redirecting to dashboard...</p>
          </>
        )}
      </div>
    </div>
  );
};

export default OAuthCallback;