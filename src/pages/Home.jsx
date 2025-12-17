import React from 'react';
import Hero from '../components/Hero';

const Home = () => {
  return (
    <>
      <Hero />
      
      {/* Sección de información */}
      <section className="section">
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            <div className="card">
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Nuestra Historia</h3>
              <p>
                El Museo Parque Angostura es un espacio cultural ubicado en la hermosa Región del Biobío, 
                dedicado a preservar y difundir el patrimonio histórico, cultural y natural de la zona.
              </p>
            </div>
            
            <div className="card">
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Exposiciones</h3>
              <p>
                Contamos con exposiciones permanentes y temporales que muestran la riqueza cultural 
                y natural de la región, desde arte precolombino hasta historia contemporánea.
              </p>
            </div>
            
            <div className="card">
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Actividades</h3>
              <p>
                Ofrecemos visitas guiadas, talleres educativos, eventos culturales y nuestro 
                popular quiz interactivo para aprender sobre el museo de forma divertida.
              </p>
            </div>
          </div>

          {/* Llamado a la acción */}
          <div style={{ 
            textAlign: 'center', 
            backgroundColor: 'var(--primary-color)', 
            color: 'var(--white)',
            padding: '3rem',
            borderRadius: 'var(--radius)'
          }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>¿Listo para el desafío?</h2>
            <p style={{ fontSize: '1.125rem', marginBottom: '2rem', opacity: 0.9 }}>
              Pon a prueba tus conocimientos sobre el Museo Parque Angostura con nuestro quiz interactivo
            </p>
            <a href="/quiz" className="btn btn-secondary" style={{ fontSize: '1.125rem', padding: '12px 30px' }}>
              Comenzar Quiz
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;