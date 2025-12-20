import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <h3>George's Resto-Cafe</h3>
        <br></br>
        <ul className="footer-links">
          <li><Link to="/" style={{color: '#ccc'}}>Home</Link></li>
          <li><Link to="/menu" style={{color: '#ccc'}}>Menu</Link></li>
          <li><Link to="/about" style={{color: '#ccc'}}>About</Link></li>
          <li><Link to="/contact" style={{color: '#ccc'}}>Contact</Link></li>
        </ul>
        <p>&copy;2025 George's Resto-Cafe.</p>
      </div>
    </footer>
  );
};

export default Footer;