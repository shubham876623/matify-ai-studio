import React, { useState } from "react";
import { X, Menu } from "lucide-react";
import Login from "../logins/Login";
import Signup from "../logins/Signup";
import { Link } from "react-router-dom";

const HomeNavbar = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-4 p-2">
        <Link to="#">
          <h6>Discard</h6>
        </Link>
        <Link to="/pricing">
          <h6>Pricing</h6>
        </Link>
        <button
          onClick={() => setShowLogin(true)}
          style={{ color: "#FF2F92" }}
          className="py-2 px-3 transition-all duration-300 rounded-sm hover:scale-105 hover:shadow-xl hover:shadow-[#FF2F92]/40"
        >
          Login
        </button>
        <button
          onClick={() => setShowSignup(true)}
          style={{ borderRadius: "6px" }}
          className="bg-primary text-white py-2 px-3 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#FF2F92]/40"
        >
          Signup
        </button>
      </div>

      {/* Mobile / Tab Toggle Button */}
      <div className="md:hidden flex items-center p-2">
        <button onClick={() => setIsMenuOpen(true)}>
          <Menu size={28} className="text-white" />
        </button>
      </div>

      {/* Mobile / Tab Sidebar Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-[#111] w-64 h-full shadow-lg p-6 relative">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>

            <nav className="flex flex-col gap-4 mt-8">
              <Link
                to="#"
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:text-[#FF2F92]"
              >
                Discard
              </Link>
              <Link
                to="/pricing"
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:text-[#FF2F92]"
              >
                Pricing
              </Link>
              <button
                onClick={() => {
                  setShowLogin(true);
                  setIsMenuOpen(false);
                }}
                className="text-[#FF2F92] py-2 px-3 rounded-sm  hover:bg-[#FF2F92] hover:text-white"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setShowSignup(true);
                  setIsMenuOpen(false);
                }}
                className="bg-primary text-white py-2 px-3 rounded-sm hover:opacity-90"
              >
                Signup
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* Login Component */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-[#000000db] rounded-sm p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
            <Login
              onClose={() => setShowLogin(false)}
              onSwitchToSignup={() => {
                setShowLogin(false);
                setShowSignup(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Signup Component */}
      {showSignup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-[#000000db] rounded-sm p-8 max-w-md w-full mx-4 border border-[#FF2F92]/30 relative">
            <button
              onClick={() => setShowSignup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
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

export default HomeNavbar;