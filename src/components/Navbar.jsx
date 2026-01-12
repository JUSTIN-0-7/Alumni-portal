import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaUniversity, FaSignInAlt, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Helper to highlight the active link
  const isActive = (path) => location.pathname === path ? 'active-link' : '';

  return (
    <nav className="navbar">
      {/* Logo Section */}
      <div className="logo" onClick={() => navigate('/')}>
        <FaUniversity className="logo-icon" /> 
        <span>AIS Portal</span>
      </div>

      {/* Desktop Navigation Links */}
      <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <Link to="/" className={isActive('/')} onClick={() => setMobileMenuOpen(false)}>Home</Link>
        <Link to="/about" className={isActive('/about')} onClick={() => setMobileMenuOpen(false)}>About</Link>
        <Link to="/events-public" className={isActive('/events-public')} onClick={() => setMobileMenuOpen(false)}>Events</Link>
        <Link to="/contact" className={isActive('/contact')} onClick={() => setMobileMenuOpen(false)}>Contact</Link>
        <button className="btn-login" onClick={() => navigate('/login')}>
          <FaSignInAlt /> Login
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Internal CSS */}
      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 50px;
          background: white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          position: sticky;
          top: 0;
          z-index: 1000;
          height: 70px;
        }

        .logo {
          font-size: 1.5em;
          font-weight: 800;
          color: #2c3e50;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }

        .logo-icon { color: #3498db; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .nav-links a {
          text-decoration: none;
          color: #555;
          font-weight: 600;
          font-size: 0.95em;
          padding-bottom: 5px;
          border-bottom: 2px solid transparent;
          transition: 0.3s;
        }

        .nav-links a:hover, .nav-links a.active-link {
          color: #3498db;
          border-bottom-color: #3498db;
        }

        .btn-login {
          background: #3498db;
          color: white;
          border: none;
          padding: 8px 25px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: bold;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: 0.3s;
        }

        .btn-login:hover {
          background: #2980b9;
          transform: translateY(-2px);
        }

        .mobile-toggle {
          display: none;
          font-size: 1.5em;
          cursor: pointer;
          color: #2c3e50;
        }

        /* Mobile Responsive Styles */
        @media (max-width: 768px) {
          .navbar { padding: 15px 20px; }
          
          .mobile-toggle { display: block; }

          .nav-links {
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: white;
            flex-direction: column;
            padding: 20px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
            display: none;
          }

          .nav-links.mobile-open {
            display: flex;
          }

          .nav-links a {
            font-size: 1.2em;
            padding: 10px 0;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;