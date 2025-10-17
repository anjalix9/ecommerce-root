import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header style={{ backgroundColor: '#333', color: '#fff', padding: '10px 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '24px' }}>
          E-Commerce
        </Link>
        <nav>
          <Link to="/products" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>
            Products
          </Link>
          <Link to="/cart" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>
            Cart ({cartItems.length})
          </Link>
          {user ? (
            <>
              <span style={{ margin: '0 10px' }}>Welcome, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-secondary" style={{ margin: '0 10px' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>
                Login
              </Link>
              <Link to="/signup" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>
                Signup
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
