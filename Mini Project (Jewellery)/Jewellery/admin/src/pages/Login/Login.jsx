import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { assets } from '../../assets/assets'; // Make sure assets.ashirwaadLogo is correctly set

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isSignup ? 'signup' : 'login';

    try {
      const res = await axios.post(`http://localhost:4000/api/admin/${endpoint}`, {
        email,
        password,
      });

      if (res.data.success) {
        localStorage.setItem('adminToken', res.data.token);
        toast.success(`${isSignup ? 'Signup' : 'Login'} successful!`);
        onLoginSuccess();
        navigate('/dashboard');
      } else {
        toast.error('Invalid credentials');
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 409) {
        toast.error("Admin already exists. Please login instead.");
      } else {
        toast.error(`${isSignup ? 'Signup' : 'Login'} failed. Try again.`);
      }
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-10 rounded-lg shadow-lg text-center">
        <img
          src={assets.logo}
          alt="Ashirwaad Logo" />
        <form onSubmit={handleSubmit} className="w-full">
          <h2 className="text-2xl font-bold mb-6">
            {isSignup ? 'Admin Signup' : 'Admin Login'}
          </h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 border border-gray-300 rounded"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-4 border border-gray-300 rounded"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
          >
            {isSignup ? 'Signup' : 'Login'}
          </button>

          <p className="mt-4 text-sm">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <span
              className="text-blue-600 cursor-pointer underline"
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? 'Login' : 'Signup'}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
