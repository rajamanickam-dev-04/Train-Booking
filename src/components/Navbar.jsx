import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Train } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Train size={32} />
          <span>TicketXpress</span>
        </Link>

        <div className="navbar-toggle" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={toggleMenu}>Home</Link>
          <Link to="/trains" className="nav-link" onClick={toggleMenu}>Train Info</Link>
          <Link to="/help" className="nav-link" onClick={toggleMenu}>Help & Support</Link>
          
          <div className="navbar-actions">
            <Link to="/login" className="btn btn-outline" onClick={toggleMenu}>Login</Link>
            <Link to="/signup" className="btn btn-primary" onClick={toggleMenu}>Sign Up</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
