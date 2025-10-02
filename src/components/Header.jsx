import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css'

function Header() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const toggleMobileNav = () => {
    setIsMobileNavOpen(!isMobileNavOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <h2>Service Manager</h2>

        {/* Hamburger button visible only on mobile */}
        <button 
          className="hamburger" 
          onClick={toggleMobileNav}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        {/* Navigation links */}
        <nav className={isMobileNavOpen ? "nav-links mobile-open" : "nav-links"}>
          <Link to="/" onClick={() => setIsMobileNavOpen(false)}>Home</Link>
          <Link to="/services" onClick={() => setIsMobileNavOpen(false)}>Services</Link>
          <Link to="/blog" onClick={() => setIsMobileNavOpen(false)}>Blog</Link>
          <Link to="/contact" onClick={() => setIsMobileNavOpen(false)}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
