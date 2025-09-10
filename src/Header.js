import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <img src="/logo.png" alt="Duville Estates Logo" />
        </div>
        <nav className="nav">
          <ul>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#engineering">Duville Engineering</a></li>
            <li><a href="#construction">Construction</a></li>
            <li><a href="#cares">Duville Cares</a></li>
            <li><a href="#about">About Us</a></li>
          </ul>
        </nav>
        <button className="quick-connect">Quick Connect</button>
      </div>
    </header>
  );
};

export default Header;
