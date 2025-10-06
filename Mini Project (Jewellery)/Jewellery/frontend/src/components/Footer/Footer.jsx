import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets';  


const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt="logo" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis sapiente voluptates quis minus, voluptatum accusantium excepturi similique architecto doloribus expedita voluptatem repellat aspernatur autem. Eligendi cupiditate ad esse fuga in?</p>
            <div className="footer-social-icons">
                <img src={assets.icon.facebook} alt="" />
                <img src={assets.icon.twitter} alt="" />
                <img src={assets.icon.linkedin} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>Company</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91 1234567890</li>
                <li>contact@ashirwaad.com</li>
            </ul>
        </div>
       </div>
       <hr />
       <p className="footer-copyright">Copyright 2024 @ Ashirwaad.com - All Right Rserved.</p>

    </div>
  )
}

export default Footer
