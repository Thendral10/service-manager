// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'

function Header() {
  return (
    <header style={{
      width: '100%',
      backgroundColor: '#333',
      color: '#fff',
      padding: '1rem 0'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2>Service Manager</h2>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
          <Link to="/services" style={{ color: '#fff', textDecoration: 'none' }}>Services</Link>
          <Link to="/blog" style={{ color: '#fff', textDecoration: 'none' }}>Blog</Link>
          <Link to="/contact" style={{ color: '#fff', textDecoration: 'none' }}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
