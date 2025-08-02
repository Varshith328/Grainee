import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';

const Footer = () => {
  const location = useLocation();
  
  // Only show on home page
  if (location.pathname === '/login') {
    return null;
  }

   if (location.pathname === '/register') {
    return null;
  }

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-links">
          <Link to="/contact" className="footer-link">Contact</Link>
          <Link to="/about" className="footer-link">About Us</Link>
          <Link to="/privacy" className="footer-link">Privacy Policy</Link>
          <Link to="/terms" className="footer-link">Terms of Service</Link>
        </div>
        <div className="footer-social">
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-icon" 
            aria-label="Facebook"
          >
            <i className="fab fa-facebook"></i>
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-icon" 
            aria-label="Twitter"
          >
            <i className="fab fa-twitter"></i>
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-icon" 
            aria-label="Instagram"
          >
            <i className="fab fa-instagram"></i>
          </a>
        </div>
        <div className="footer-copyright">
          <p>&copy; {new Date().getFullYear()} GRAINE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;