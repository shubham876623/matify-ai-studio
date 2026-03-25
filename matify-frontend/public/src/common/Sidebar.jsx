import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import Login from 'pages/logins/Login';
import Signup from 'pages/logins/Signup';
import api from '../api/axiosWithRefresh';
import { isLoggedIn } from "../utils/auth";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState(false);
  const [creditsRemaining, setCreditsRemaining] = useState(0);
  const [loggedIn, setLoggedIn] = useState(isLoggedIn()); // init from token

  const [isHeaderOpen, setIsHeaderOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [activePath, setActivePath] = useState('');

  const menuItems = [
    { name: 'Explore', image: '_next/sidebar/explore.png', path: '/', showInBottom: true },
    { name: 'Create', image: '_next/sidebar/Sparkles.png', path: '/create', showInBottom: true },
    { name: 'Edit', image: '_next/sidebar/Edit.png', path: '/edit', showInBottom: true },
    { name: 'Favourites', image: '_next/sidebar/liked.png', path: '/favourites', showInBottom: true },
    { name: 'Help', image: '_next/sidebar/Help.png', path: '/support', showInBottom: false },
    { name: 'Billing', image: '_next/sidebar/Billing.png', path: '/pricing', showInBottom: false },
  ];

  const fetchCredits = async () => {
    try {
      const res = await api.get("/api/credits/");
      setCreditsRemaining(res.data.credits_remaining);
    } catch (err) {
      console.error("Failed to fetch credits", err);
      setCreditsRemaining(0);
    }
  };

  // Initial check
  useEffect(() => {
    if (isLoggedIn()) {
      fetchCredits();
      setLoggedIn(true);
    } else {
      setCreditsRemaining(0);
      setLoggedIn(false);
    }
  }, []);

  // 🔄 Auto update if tokens change (login/logout elsewhere in app)
  useEffect(() => {
    const handleStorageChange = () => {
      if (isLoggedIn()) {
        setLoggedIn(true);
        fetchCredits();
      } else {
        setLoggedIn(false);
        setCreditsRemaining(0);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    setActivePath(location.pathname + location.hash);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh');
    localStorage.removeItem('username');
    setLoggedIn(false);
    setCreditsRemaining(0);
    // navigate("/");
    window.location.reload();
    setShowLogin(true); //
  };

  const DesktopSidebar = () => (
    <div className="w-20 bg-[rgb(38,39,43)] min-h-screen flex flex-col items-center py-4">
      <div className="mb-8 group cursor-pointer">
        <div className="h-10 w-10 flex items-center justify-center mt-1">
          <img src="_next/logo.png" alt="Logo" className="rounded" />
        </div>
      </div>

      <nav className="flex flex-col space-y-2 flex-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`group relative flex flex-col items-center p-2 rounded-lg transition-all duration-200 min-w-[60px] ${isActive ? '' : 'hover:bg-gray-800/50'}`}
            >
              <div className={`w-7 h-7 mb-1 transition-all duration-200 p-1 rounded ${isActive ? 'scale-110 bg-pink-500/20' : 'group-hover:scale-105'}`}>
                <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
              </div>
              <span className={`text-xs font-medium transition-all duration-200 ${isActive ? 'text-pink-400 font-semibold' : 'text-gray-400 group-hover:text-gray-300'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Credits */}
      <div className="rounded-lg p-2 mb-4 transition-all duration-200 bg-gray-800 hover:bg-gray-700">
        <div className="flex flex-col items-center text-center">
          <img src="_next/sidebar/Credits.png" alt="Credits" className="w-6 h-6 mb-1" />
          <span className="text-sm font-bold text-white">{creditsRemaining}</span>
          <span className="text-xs text-gray-400">Credits</span>
        </div>
      </div>

      {/* Logout */}
      {loggedIn && (
        <div className="flex flex-col space-y-3 mt-auto">
          <button onClick={handleLogout} className="group flex flex-col items-center p-2 rounded-lg transition-all duration-200 hover:bg-gray-800/50">
            <div className="w-6 h-6 rounded-full flex items-center justify-center overflow-hidden">
              <img src="_next/sidebar/Logout.png" alt="Logout" className="w-full h-full object-cover" />
            </div>
            <span className="text-xs text-gray-400">Logout</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {!isMobile ? <DesktopSidebar /> : null}

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-opacity-70 backdrop-blur-sm">
          <div className="bg-[#000000db] rounded-xl p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
            <button onClick={() => setShowLogin(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white z-10">
              <X size={24} />
            </button>
            <Login
              onClose={() => {
                setShowLogin(false);
                if (isLoggedIn()) {
                  setLoggedIn(true);
                  fetchCredits(); // refresh credits after login
                }
              }}
              onSwitchToSignup={() => { setShowLogin(false); setShowSignup(true); }}
            />
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignup && (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-opacity-70 backdrop-blur-sm">
          <div className="bg-[#000000db] rounded-xl p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
            <button onClick={() => setShowSignup(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white z-10">
              <X size={24} />
            </button>
            <Signup
              onClose={() => setShowSignup(false)}
              onSwitchToLogin={() => { setShowSignup(false); setShowLogin(true); }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
