import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Información del Museo */}
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--secondary-color)' }}>
              Museo Parque Angostura
            </h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '0.5rem' }}>
              Un espacio cultural dedicado a preservar y difundir el patrimonio de la Región del Biobío.
            </p>
            <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
              Región del Biobío, Chile
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--secondary-color)' }}>
              Enlaces Rápidos
            </h3>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.9rem' }}>
                  Inicio
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/acerca" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.9rem' }}>
                  Acerca del Museo
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/exposiciones" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.9rem' }}>
                  Exposiciones
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/visita" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.9rem' }}>
                  Horarios y Tarifas
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/quiz" style={{ color: 'var(--white)', opacity: 0.8, fontSize: '0.9rem' }}>
                  Quiz Interactivo
                </Link>
              </li>
            </ul>
          </div>

          {/* Información de contacto */}
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--secondary-color)' }}>
              Contacto
            </h3>
            <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Teléfono:</strong> +56 9 XXXX XXXX
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Email:</strong> info@angosturadelbiobio.cl
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Web oficial:</strong> 
                <a 
                  href="https://angosturadelbiobio.cl/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: 'var(--secondary-color)', marginLeft: '5px' }}
                >
                  angosturadelbiobio.cl
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Derechos de autor */}
        <div style={{ 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          paddingTop: '1rem',
          textAlign: 'center',
          fontSize: '0.875rem',
          opacity: 0.6
        }}>
          <p>
            &copy; {currentYear} Museo Parque Angostura - Biobío, Chile. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;