import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import Login from 'pages/logins/Login';
import Signup from 'pages/logins/Signup';
import api from '../api/axiosWithRefresh';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [username, setUsername] = useState(null); // ✅ username state

  const location = useLocation();
  const navigate = useNavigate();
  const observer = useRef(null);

  const navItems = [
    { name: 'Snaps', href: '/shots', isSection: false },
    { name: 'Reels', href: '/reels', isSection: false },
    { name: 'VFX', href: '/vfx', isSection: false },
    { name: 'Avatars', href: '/avatars', isSection: false },
    { name: 'Edits', href: '/edit', isSection: false },
    { name: 'Pricing', href: '/pricing', isSection: false },
    { name: 'Support', href: '/support', isSection: false },
  ];

  // ✅ Check logged-in user
  const fetchUser = async () => {
    try {
      const res = await api.get('/api/auth/users/me/');
      setUsername(res.data.username);
      localStorage.setItem('username', res.data.username);
    } catch (err) {
      setUsername(null);
      localStorage.removeItem('username');
    }
  };

  useEffect(() => {
    fetchUser();
  }, [location.pathname]); // refresh on route change

  const isLinkActive = (href, isSection) => {
    if (isSection) return activePath === href;
    return activePath === href || activePath.startsWith(href + '/');
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh');
    localStorage.removeItem('username');
    setUsername(null);
    navigate('/');
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-black shadow-lg border-b border-black border-opacity-20">
        <nav className="container mx-auto h-16 flex items-center justify-between px-4">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className={`relative px-4 py-2 rounded-sm text-[14px] font-medium transition-all duration-300 ${
                  isLinkActive(item.href, item.isSection)
                    ? 'text-[#FF2F92]'
                    : 'text-white hover:text-[#FF2F92] hover:bg-white/10'
                }`}
              >
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          {/* ✅ If username exists → show profile + logout */}
          {username ? (
            <div className="hidden lg:flex items-center gap-4">
              <span className="text-white font-medium">Hi, {username}</span>
              <button
                onClick={handleLogout}
                className="py-2 px-3 rounded-sm bg-red-500 text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => setShowLogin(true)}
                style={{ color: "#FF2F92", border: "1px solid #FF2F92" }}
                className="py-2 px-3 rounded-sm transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#FF2F92]/40"
              >
                Login
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="bg-primary text-white py-2 px-3 rounded-sm transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#FF2F92]/40"
              >
                Signup
              </button>
            </div>
          )}
        </nav>
      </header>

      <div className="h-16" />

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-70 backdrop-blur-sm">
          <div className="bg-[#000000db] rounded-sm p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
            <button onClick={() => setShowLogin(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white z-10">
              <X size={24} />
            </button>
            <Login
              onClose={() => {
                setShowLogin(false);
                fetchUser(); // ✅ refresh user after login
              }}
              onSwitchToSignup={() => {
                setShowLogin(false);
                setShowSignup(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-70 backdrop-blur-sm">
          <div className="bg-[#000000db] rounded-sm p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
            <button onClick={() => setShowSignup(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white z-10">
              <X size={24} />
            </button>
            <Signup
              onClose={() => setShowSignup(false)}
              onSwitchToLogin={() => {
                setShowSignup(false);
                setShowLogin(true);
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
