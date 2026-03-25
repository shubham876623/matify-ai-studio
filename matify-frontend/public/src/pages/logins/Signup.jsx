import React, { useState } from 'react';

const Signup = ({ onClose, onSwitchToLogin }) => {
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Signup form submitted:', formData);
        onClose();
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const toggleConfirmPasswordVisibility = () => {
        setShowConfirmPassword(!showConfirmPassword);
    };

    return (
        <>
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Create Account</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF2F92]"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">
                        Username
                    </label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF2F92]"
                        required
                    />
                </div>
                <div className="relative">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                        Password
                    </label>
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF2F92] pr-10"
                        required
                    />
                    <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="absolute right-3 top-9 p-1 focus:outline-none"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? (
                            <img 
                                src="https://ik.imagekit.io/lbcat4hy8/close.png?updatedAt=1754043329571" 
                                alt="Hide password" 
                                className="h-5 w-5"
                            />
                        ) : (
                            <img 
                                src="https://ik.imagekit.io/lbcat4hy8/open.png?updatedAt=1754043329809" 
                                alt="Show password" 
                                className="h-5 w-5"
                            />
                        )}
                    </button>
                </div>
                <div className="relative">
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-1">
                        Confirm Password
                    </label>
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF2F92] pr-10"
                        required
                    />
                    <button
                        type="button"
                        onClick={toggleConfirmPasswordVisibility}
                        className="absolute right-3 top-8 p-1 focus:outline-none"
                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                        {showConfirmPassword ? (
                            <img 
                                src="https://ik.imagekit.io/lbcat4hy8/close.png?updatedAt=1754043329571" 
                                alt="Hide password" 
                                className="h-5 w-5"
                            />
                        ) : (
                            <img 
                                src="https://ik.imagekit.io/lbcat4hy8/open.png?updatedAt=1754043329809" 
                                alt="Show password" 
                                className="h-5 w-5"
                            />
                        )}
                    </button>
                </div>
                <button
                    type="submit"
                    className="w-full bg-primary text-white py-2 px-4 rounded-sm font-bold hover:bg-primary/90 transition-all duration-300"
                >
                    Sign Up
                </button>
                <p className="text-center text-gray-400 text-sm mt-4">
                    Already have an account?{' '}
                    <button
                        type="button"
                        onClick={onSwitchToLogin}
                        className="text-primary hover:underline"
                    >
                        Login here
                    </button>
                </p>
            </form>
        </>
    );
};

export default Signup;