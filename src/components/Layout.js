import React from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import '../App.css';

const Layout = ({ children }) => {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Bar */}
      <header className="top-bar">
        <div className="logo-text">
  <Link to="/" className="logo-link">
    <div className="logo-lines">
      <strong className="logo-main">GRAINE</strong>
      <span className="logo-sub">The Rice Brand</span>
    </div>
  </Link>
</div>

        <nav className="top-links">
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart ({totalItems})</Link>
          {/*<Link to="/contact">Contact</Link>*/}
          
          {user ? (
            <>
              <button onClick={logout} className="logout-btn">Logout</button>
              {user.isAdmin && (
                <Link to="/dashboard">Dashboard</Link>
              )}
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>
    </div>
  );
};

export default Layout;