import React, { useState } from 'react';
import api from '../../api/axiosWithRefresh'; // ✅ same axios instance as old frontend
import { useNavigate } from "react-router-dom";

const Login = ({ onClose, onSwitchToSignup }) => {
    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // 🔑 API login
            const res = await api.post('/api/auth/jwt/create/', {
                email: loginData.email,
                password: loginData.password
            });

            // save tokens
            localStorage.setItem('access_token', res.data.access);
            localStorage.setItem('refresh', res.data.refresh);

            // fetch user info
            const userRes = await api.get('/api/auth/users/me/');
            localStorage.setItem('username', userRes.data.username);

          if (onClose) onClose();

      // ✅ Redirect to homepage
      navigate("/");
      window.location.reload();
    } catch (err) {
      console.error("Login failed", err);
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <>
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Login</h2>

            {error && (
                <p className="text-red-500 text-sm text-center mb-2">{error}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="loginEmail" className="block text-sm font-medium text-gray-300 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        id="loginEmail"
                        name="email"
                        value={loginData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF2F92]"
                        required
                    />
                </div>
                <div className="relative">
                    <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-300 mb-1">
                        Password
                    </label>
                    <input
                        type={showPassword ? "text" : "password"}
                        id="loginPassword"
                        name="password"
                        value={loginData.password}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF2F92] pr-10"
                        required
                    />
                    <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="absolute right-3 top-8 p-1 focus:outline-none"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? (
                            <img 
                                src="https://ik.imagekit.io/lbcat4hy8/close.png?updatedAt=1754043329571" 
                                alt="Hide password" 
                                className="h-6 w-6"
                            />
                        ) : (
                            <img 
                                src="https://ik.imagekit.io/lbcat4hy8/open.png?updatedAt=1754043329809" 
                                alt="Show password" 
                                className="h-6 w-6"
                            />
                        )}
                    </button>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full bg-primary text-white py-2 px-4 rounded-sm font-bold hover:bg-[#FF2F92]/90 transition-all duration-300 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Signing in...' : 'Login'}
                </button>
                <p className="text-center text-gray-400 text-sm mt-4">
                    Don't have an account?{' '}
                    <button
                        type="button"
                        onClick={onSwitchToSignup}
                        className="text-primary hover:underline"
                    >
                        Sign up here
                    </button>
                </p>
            </form>
        </>
    );
};

export default Login;
