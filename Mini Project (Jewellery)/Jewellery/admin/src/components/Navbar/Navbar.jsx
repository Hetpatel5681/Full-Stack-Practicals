import React from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";

const Navbar = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    toast.success("Logged out successfully!");
    onLogout(); // 👈 triggers re-render and redirects
    navigate('/login');
  };

  return (
    <div className='navbar'>
      <img className='logo' src={assets.logo} alt="Logo" />
      <div className='navbar-right'>
        <img className='profile' src={assets.het} alt="Admin" />
        <button onClick={handleLogout} className='logout-btn'>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;
