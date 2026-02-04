import React from 'react';
import '../styles/layout.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About School</h3>
            <p>A premier educational institution dedicated to excellence in academics and character development.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/notices">Notices</a></li>
              <li><a href="/gallery">Gallery</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <ul>
              <li>📞 +1 (XXX) XXX-XXXX</li>
              <li>📧 info@school.com</li>
              <li>📍 123 School Lane, City</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <ul>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} School Website. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
