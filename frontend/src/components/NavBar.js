import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../Context'; 
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout'; 
import DashboardIcon from '@mui/icons-material/Dashboard'; 

const NavBar = () => {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const handleAuthClick = () => {
    if (user) {
      logout();
      navigate('/');
    } else {
      navigate('/login');
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" style={{textDecoration: 'none'}}>George's</Link>
      
      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/menu" className="nav-item">Menu</Link>
        <Link to="/about" className="nav-item">About</Link>
        <Link to="/contact" className="nav-item">Contact</Link>
      </div>

      <div className="nav-icons" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        
        {user && user.role === 'admin' && (
          <Link to="/admin" className="admin-icon-wrapper" aria-label="Admin Dashboard" title="Admin Dashboard">
            <DashboardIcon sx={{ fontSize: 24, color: '#333' }} />
          </Link>
        )}

        <Link to="/cart" className="cart-icon-wrapper" aria-label="View Cart">
          <ShoppingCartIcon sx={{ fontSize: 24, color: '#333' }} />
        </Link>

        <div 
          className="user-icon-wrapper" 
          onClick={handleAuthClick} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          aria-label={user ? "Logout" : "Login"}
          title={user ? "Logout" : "Login"}
        >
          {user ? (
            <LogoutIcon sx={{ fontSize: 24, color: '#333' }} /> 
          ) : (
            <PersonIcon sx={{ fontSize: 24, color: '#333' }} /> 
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;