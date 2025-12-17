import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ isAuthenticated, user, logout }) => {
  const location = useLocation();
  
  const navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/acerca', label: 'Acerca del Museo' },
    { path: '/exposiciones', label: 'Exposiciones' },
    { path: '/visita', label: 'Visita' },
    { path: '/quiz', label: 'Quiz Interactivo' },
  ];

  return (
    <header>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '50px',
              height: '50px',
              backgroundColor: 'var(--secondary-color)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--white)',
              fontWeight: 'bold',
              fontSize: '1.2rem'
            }}>
              MPA
            </div>
            <div>
              <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Museo Parque Angostura</h1>
              <p style={{ fontSize: '0.875rem', opacity: 0.8, margin: 0 }}>Biobío, Chile</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  color: location.pathname === link.path ? 'var(--secondary-color)' : 'var(--white)',
                  fontWeight: location.pathname === link.path ? '600' : '400',
                  transition: 'var(--transition)'
                }}
              >
                {link.label}
              </Link>
            ))}

            {/* Admin Access */}
            {isAuthenticated ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '0.875rem' }}>Hola, {user?.name}</span>
                <Link to="/admin/dashboard" className="btn btn-secondary" style={{ padding: '8px 16px' }}>
                  Panel Admin
                </Link>
                <button 
                  onClick={logout} 
                  className="btn" 
                  style={{ 
                    padding: '8px 16px', 
                    backgroundColor: 'transparent', 
                    border: '1px solid var(--white)' 
                  }}
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link to="/admin/login" className="btn btn-secondary" style={{ padding: '8px 16px' }}>
                Admin
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;