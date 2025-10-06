import React, { useState } from 'react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="App">
      <div className="menu-icon" onClick={toggleSidebar}>
        &#9776;
      </div>

      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <button className="nav-button">Home</button>
        <button className="nav-button">About</button>
        <button className="nav-button">Contact</button>
      </div>

      <div className="main-content">
        <h1>Welcome to My Website</h1>
        <p>This is the main content of the webpage.</p>
      </div>
    </div>
  );
}

export default App;
