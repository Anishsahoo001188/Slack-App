import { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser, handleOAuthCallback, isAuthenticated } from '../services/authService';

// Create the context with default values
const AuthContext = createContext({ 
  authState: {
    token: null,
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  },
  login: () => {},
  logout: () => {},
});

// Custom hook to use the auth context
export const useAuth = () => useContext(AuthContext);

// Provider component
export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    token: localStorage.getItem('token'),
    user: null,
    isAuthenticated: isAuthenticated(),
    isLoading: true,
    error: null,
  });

  // Load user data on mount if token exists
  useEffect(() => {
    const loadUser = async () => {
      if (authState.token) {
        try {
          const user = await getCurrentUser();
          setAuthState(prev => ({
            ...prev,
            user,
            isAuthenticated: true,
            isLoading: false,
          }));
        } catch (error) {
          console.error('Error loading user:', error);
          setAuthState(prev => ({
            ...prev,
            token: null,
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: 'Failed to load user data',
          }));
          localStorage.removeItem('token');
        }
      } else {
        setAuthState(prev => ({
          ...prev,
          isLoading: false,
        }));
      }
    };

    // Check for OAuth callback token
    const token = handleOAuthCallback();
    if (token && !authState.token) {
      setAuthState(prev => ({
        ...prev,
        token,
        isAuthenticated: true,
      }));
    }

    loadUser();
  }, [authState.token]);

  // Login function
  const login = (token) => {
    localStorage.setItem('token', token);
    setAuthState(prev => ({
      ...prev,
      token,
      isAuthenticated: true,
      error: null,
    }));
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    setAuthState({
      token: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  };

  return (
    <AuthContext.Provider value={{ authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};