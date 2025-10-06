import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import { Routes, Route, Navigate } from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Orders from './pages/Orders/Orders'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Dashboard from './pages/Dashboard/Dashboard';
import Login from './pages/Login/Login';
import Users from './pages/Users/Users';


const App = () => {

  const url = "http://localhost:4000";

  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('adminToken'));

  const handleLoginSuccess = () => {
    setIsAuthenticated(true); // Force re-render
  };

  return (
    <div>
      <ToastContainer />
      {isAuthenticated && <Navbar onLogout={() => setIsAuthenticated(false)} />}

      <hr />
      <div className="app-content">
        {isAuthenticated && <Sidebar />}
        <Routes>
          {!isAuthenticated ? (
            <>
              <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          ) : (
            <>
              <Route path="/login" element={<Navigate to="/dashboard" />} />
              <Route path="/" element={<Dashboard url={url} />} />
              <Route path="/dashboard" element={<Dashboard url={url} />} />
              <Route path="/adminusers" element={<Users url={url} />} />
              <Route path="/add" element={<Add url={url} />} />
              <Route path="/list" element={<List url={url} />} />
              <Route path="/orders" element={<Orders url={url} />} />
            </>
          )}
        </Routes>
      </div>
    </div>
  )
}

export default App