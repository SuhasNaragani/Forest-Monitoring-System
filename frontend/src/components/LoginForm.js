import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const LoginForm = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', credentials);
      localStorage.setItem('token', response.data.token);
      onLogin(response.data.user);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const demoUsers = [
    { email: 'admin@ecowatch.com', role: 'Admin', password: 'demo' },
    { email: 'researcher@ecowatch.com', role: 'Researcher', password: 'demo' },
    { email: 'user@ecowatch.com', role: 'User', password: 'demo' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg to-dark-card flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-dark-card/80 backdrop-blur-sm rounded-lg p-8 neon-border max-w-md w-full"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 bg-gradient-to-r from-neon-green to-neon-blue rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <span className="text-2xl">🌍</span>
          </motion.div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-neon-green to-neon-blue bg-clip-text text-transparent">
            EcoWatch
          </h1>
          <p className="text-gray-400 mt-2">Forest Health Monitoring System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={credentials.email}
              onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
              className="w-full px-4 py-3 bg-dark-bg/50 border border-neon-green/30 rounded-lg focus:border-neon-green focus:outline-none text-white"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              className="w-full px-4 py-3 bg-dark-bg/50 border border-neon-green/30 rounded-lg focus:border-neon-green focus:outline-none text-white"
              placeholder="Enter your password"
              required
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-neon-green to-neon-blue text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </motion.button>
        </form>

        <div className="mt-8">
          <p className="text-sm text-gray-400 mb-4 text-center">Demo Accounts:</p>
          <div className="space-y-2">
            {demoUsers.map((user) => (
              <motion.button
                key={user.email}
                whileHover={{ scale: 1.02 }}
                onClick={() => setCredentials({ email: user.email, password: user.password })}
                className="w-full text-left p-3 bg-dark-bg/30 rounded-lg border border-gray-600 hover:border-neon-green/50 transition-all"
              >
                <div className="flex justify-between items-center">
                  <span className="text-white text-sm">{user.email}</span>
                  <span className="text-neon-green text-xs">{user.role}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginForm;