import React from 'react';

const About = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Acerca del Museo Parque Angostura</h2>
        
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.75rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
              Nuestra Misión
            </h3>
            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              El Museo Parque Angostura tiene como misión preservar, investigar y difundir el patrimonio 
              cultural y natural de la Región del Biobío, promoviendo la educación, la cultura y el 
              turismo sustentable en la zona.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.75rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
              Historia
            </h3>
            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              Fundado en el corazón de la Región del Biobío, el museo se encuentra en un entorno natural 
              privilegiado junto al río. A lo largo de los años, se ha consolidado como un referente 
              cultural de la zona, atrayendo a visitantes de todo Chile y el mundo.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.75rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
              Colecciones
            </h3>
            <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              Nuestras colecciones incluyen artefactos históricos, muestras geológicas, flora y fauna 
              local, así como exposiciones temporales que destacan diversos aspectos de la cultura 
              regional y nacional.
            </p>
          </div>

          <div className="card" style={{ marginTop: '2rem' }}>
            <h3 style={{ fontSize: '1.75rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
              Visítanos
            </h3>
            <p style={{ fontSize: '1.125rem', lineHeight: '1.8' }}>
              Te invitamos a explorar nuestro museo y disfrutar de la belleza natural que nos rodea. 
              Consulta nuestra sección de Visita para información sobre horarios, tarifas y cómo llegar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;