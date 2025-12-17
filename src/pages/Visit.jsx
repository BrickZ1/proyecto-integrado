import React from 'react';

const Visit = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Planifica tu Visita</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {/* Horarios */}
          <div className="card">
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Horarios</h3>
            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Martes a Domingo</p>
              <p style={{ color: 'var(--text-light)' }}>10:00 - 18:00 horas</p>
            </div>
            <div>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Lunes</p>
              <p style={{ color: 'var(--text-light)' }}>Cerrado</p>
            </div>
          </div>

          {/* Tarifas */}
          <div className="card">
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Tarifas</h3>
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Adultos</p>
              <p style={{ color: 'var(--text-light)' }}>$3.000 CLP</p>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Estudiantes y Adultos Mayores</p>
              <p style={{ color: 'var(--text-light)' }}>$1.500 CLP</p>
            </div>
            <div>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Niños (menores de 12 años)</p>
              <p style={{ color: 'var(--text-light)' }}>Gratis</p>
            </div>
          </div>

          {/* Ubicación */}
          <div className="card">
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Ubicación</h3>
            <p style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>
              Región del Biobío, Chile
            </p>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              Nos encontramos en un entorno natural privilegiado junto al río Biobío, 
              ofreciendo una experiencia única que combina cultura y naturaleza.
            </p>
            <a 
              href="https://angosturadelbiobio.cl/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              Ver en el Mapa
            </a>
          </div>
        </div>

        {/* Información adicional */}
        <div className="card">
          <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Información Importante</h3>
          <ul style={{ listStyle: 'none' }}>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--secondary-color)', marginRight: '10px' }}>✓</span>
              <span>Acceso para personas con movilidad reducida</span>
            </li>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--secondary-color)', marginRight: '10px' }}>✓</span>
              <span>Estacionamiento gratuito</span>
            </li>
            <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--secondary-color)', marginRight: '10px' }}>✓</span>
              <span>Visitas guiadas disponibles (reserva previa)</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--secondary-color)', marginRight: '10px' }}>✓</span>
              <span>Tienda de souvenirs y cafetería</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Visit;