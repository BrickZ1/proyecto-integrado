import React from 'react';

const Exhibitions = () => {
  const exhibitions = [
    {
      title: "Patrimonio Cultural del Biobío",
      description: "Exposición permanente que muestra la rica herencia cultural de la región, desde los pueblos originarios hasta la actualidad.",
      image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Flora y Fauna Regional",
      description: "Descubre la biodiversidad única de la Región del Biobío a través de muestras interactivas y educativas.",
      image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Arte Contemporáneo Local",
      description: "Exposición temporal de artistas contemporáneos de la región, mostrando diversas técnicas y perspectivas.",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Historia Geológica",
      description: "Un viaje a través del tiempo geológico de la zona, con muestras de rocas, minerales y fósiles.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Exposiciones</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {exhibitions.map((exhibition, index) => (
            <div key={index} className="card">
              <div style={{ 
                width: '100%', 
                height: '200px', 
                backgroundColor: '#eee',
                marginBottom: '1.5rem',
                borderRadius: 'var(--radius)',
                overflow: 'hidden'
              }}>
                <img 
                  src={exhibition.image} 
                  alt={exhibition.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                {exhibition.title}
              </h3>
              <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
                {exhibition.description}
              </p>
              <button className="btn btn-primary" style={{ width: '100%' }}>
                Más Información
              </button>
            </div>
          ))}
        </div>

        {/* Próximas exposiciones */}
        <div className="card">
          <h3 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>Próximas Exposiciones</h3>
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>
              "Fotografía Natural del Biobío" - Desde el 15 de Diciembre
            </p>
            <p style={{ color: 'var(--text-light)' }}>
              Exposición de fotografías que capturan la belleza natural de la región en todas las estaciones.
            </p>
          </div>
          <div>
            <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>
              "Artesanía Tradicional Mapuche" - Desde el 20 de Enero
            </p>
            <p style={{ color: 'var(--text-light)' }}>
              Muestra de artesanía mapuche con demostraciones en vivo de técnicas tradicionales.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Exhibitions;