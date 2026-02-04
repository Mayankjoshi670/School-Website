import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/layout.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="logo">
            📚 School Website
          </Link>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/notices">Notices</Link></li>
            <li><Link to="/news">News</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/admin/login">Admin</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
