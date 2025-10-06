import React from 'react';
import './Header.css';

const Header = ({ onViewItemsClick }) => {
  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Order your favourite jewellery here</h2>
        <p>
          Discover timeless elegance with Ashirwaad Jewellery — where every piece tells a story of craftsmanship, tradition, and radiant beauty.
        </p>
        <button onClick={onViewItemsClick}>View Items</button>
      </div>
    </div>
  );
};

export default Header;
