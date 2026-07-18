import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      background: 'rgba(255, 255, 255, 0.72)',
      borderTop: '1px solid rgba(15, 23, 42, 0.08)',
      padding: '32px 20px',
      marginTop: 'auto',
      backdropFilter: 'blur(16px)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px'
      }}>
        <div>
          <h3 style={{ color: '#ff7a1a', marginBottom: '8px' }}>ShopNest</h3>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Premium e-commerce, thoughtfully designed.</p>
        </div>

        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <Link to="/about" style={{ color: '#64748b', fontSize: '0.95rem' }}>About Us</Link>
          <Link to="/return" style={{ color: '#64748b', fontSize: '0.95rem' }}>Return Policy</Link>
          <Link to="/disclaimer" style={{ color: '#64748b', fontSize: '0.95rem' }}>Disclaimer</Link>
        </div>

        <div style={{ color: '#64748b', fontSize: '0.95rem' }}>
          &copy; {new Date().getFullYear()} ShopNest. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
