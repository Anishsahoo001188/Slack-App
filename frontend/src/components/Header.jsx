import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Header = () => {
  const { authState, logout } = useAuth();
  const { isAuthenticated, user } = authState;

  return (
    <header className="bg-slate-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">Slack Connect</Link>
        
        <nav>
          <ul className="flex space-x-4">
            {isAuthenticated ? (
              <>
                <li>
                  <Link to="/dashboard" className="hover:text-slate-300">Dashboard</Link>
                </li>
                <li>
                  <Link to="/messages" className="hover:text-slate-300">Messages</Link>
                </li>
                <li>
                  <button 
                    onClick={logout} 
                    className="hover:text-slate-300"
                  >
                    Logout
                  </button>
                </li>
                {user && (
                  <li className="ml-4 font-semibold">
                    {user.slackTeamName}
                  </li>
                )}
              </>
            ) : (
              <li>
                <Link to="/login" className="hover:text-slate-300">Connect to Slack</Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;