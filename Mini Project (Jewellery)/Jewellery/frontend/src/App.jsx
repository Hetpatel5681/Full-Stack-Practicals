import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer';
import { Routes, Route } from 'react-router-dom'  
import Home from './pages/Home/Home'              
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import LoginPopup from './components/LoginPopup/LoginPopup';
import Verify from './pages/Verify/Verify';
import MyOrders from './pages/MyOrders/MyOrders';
import MyProfile from './pages/MyProfile/MyProfile';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const App = () => {

  const [showLogin,setShowLogin] = useState(false)

  return (
    <>
    <ToastContainer position="top-center" />
    {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:<></>}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path="/" element={<Home />} />           
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<PlaceOrder />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route path="/myprofile" element={<MyProfile />} />
      </Routes>
    </div>
    <Footer />
    </>
    
  )
}

export default App
