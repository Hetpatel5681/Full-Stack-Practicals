import React from 'react'
import './AppDownload.css'
import { assets } from '../../assets/assets'; 

const AppDownload = () => {
  return (
    <div className='app-download' id='app-download'>
        <p>For Better Experience Download <br /> Ashirwaad App</p>
        <div className="app-download-platforms">
            <img src={assets.icon.play_store} alt="" />
            <img src={assets.icon.app_store} alt="" />
        </div>
    </div>
  )
}

export default AppDownload
