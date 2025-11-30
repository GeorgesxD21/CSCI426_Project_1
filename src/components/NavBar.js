import React from 'react';
import { Link } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';

const NavBar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo" style={{textDecoration: 'none'}}>George's</Link>
      
      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/menu" className="nav-item">Menu</Link>
        <Link to="/about" className="nav-item">About</Link>
        <Link to="/contact" className="nav-item">Contact</Link>
      </div>

      <div className="nav-icons">
        <Link to="/cart" className="cart-icon-wrapper">
          <ShoppingCartIcon sx={{ fontSize: 24, color: '#333' }} />
        </Link>
        <Link to="/login" className="user-icon-wrapper">
          <PersonIcon sx={{ fontSize: 24, color: '#333' }} />
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;