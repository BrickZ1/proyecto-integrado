import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section style={{
      background: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://images.unsplash.com/photo-1583562835057-a62d1be5b13c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'var(--white)',
      padding: '120px 0',
      textAlign: 'center'
    }}>
      <div className="container">
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
          Bienvenidos al Museo Parque Angostura
        </h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
          Descubre el patrimonio cultural y natural de la Región del Biobío en un entorno único junto al río.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/visita" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '15px 30px' }}>
            Planifica tu Visita
          </Link>
          <Link to="/quiz" className="btn btn-secondary" style={{ fontSize: '1.125rem', padding: '15px 30px' }}>
            Quiz Interactivo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;