import React, { useState } from 'react';


const ContentManager = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [saving, setSaving] = useState(false);

  // Datos de ejemplo para el contenido
  const [content, setContent] = useState({
    home: {
      heroTitle: 'Bienvenidos al Museo Parque Angostura',
      heroDescription: 'Descubre el patrimonio cultural y natural de la Región del Biobío en un entorno único junto al río.',
      aboutTitle: 'Nuestra Historia',
      aboutContent: 'El Museo Parque Angostura es un espacio cultural ubicado en la hermosa Región del Biobío, dedicado a preservar y difundir el patrimonio histórico, cultural y natural de la zona.'
    },
    visit: {
      hoursTitle: 'Horarios',
      hoursContent: 'Martes a Domingo: 10:00 - 18:00 horas\nLunes: Cerrado',
      pricesTitle: 'Tarifas',
      pricesContent: 'Adultos: $3.000 CLP\nEstudiantes y Adultos Mayores: $1.500 CLP\nNiños (menores de 12 años): Gratis'
    },
    quiz: {
      welcomeTitle: 'Quiz Interactivo del Museo',
      welcomeText: '¿Cuánto sabes sobre el Museo Parque Angostura? Pon a prueba tus conocimientos con nuestro quiz interactivo y descubre datos interesantes sobre nuestra historia, colecciones y la Región del Biobío.',
      instructions: 'El quiz consta de 10 preguntas sobre el museo\nCada pregunta tiene 4 opciones de respuesta\nSolo una respuesta es correcta por pregunta\nAl final verás tu puntaje y podrás revisar las respuestas'
    }
  });

  const handleContentChange = (section, field, value) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSave = async (section) => {
    setSaving(true);
    
    // Simular guardado (luego será con Firebase)
    setTimeout(() => {
      toast.success(`Contenido de ${getSectionName(section)} guardado correctamente`);
      setSaving(false);
    }, 1000);
  };

  const getSectionName = (section) => {
    const names = {
      home: 'Inicio',
      visit: 'Visita',
      quiz: 'Quiz'
    };
    return names[section] || section;
  };

  const sections = [
    { id: 'home', label: 'Página de Inicio', icon: '🏠' },
    { id: 'visit', label: 'Información de Visita', icon: '📍' },
    { id: 'quiz', label: 'Página del Quiz', icon: '❓' }
  ];

  return (
    <div>
      <h3 style={{ color: 'var(--primary-color)', marginBottom: '2rem' }}>
        Gestión de Contenido Web
      </h3>

      <div style={{ 
        display: 'flex', 
        gap: '1rem',
        marginBottom: '2rem',
        overflowX: 'auto',
        paddingBottom: '1rem'
      }}>
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            style={{
              padding: '1rem 1.5rem',
              border: 'none',
              backgroundColor: activeSection === section.id ? 'var(--primary-color)' : '#f8f9fa',
              color: activeSection === section.id ? 'white' : 'var(--text-color)',
              borderRadius: 'var(--radius)',
              cursor: 'pointer',
              transition: 'var(--transition)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              whiteSpace: 'nowrap'
            }}
          >
            <span>{section.icon}</span>
            <span>{section.label}</span>
          </button>
        ))}
      </div>

      {/* Formulario de contenido */}
      <div className="card">
        <h4 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>
          Editar Contenido: {getSectionName(activeSection)}
        </h4>

        {activeSection === 'home' && (
          <div>
            <div className="form-group">
              <label>Título Principal (Hero)</label>
              <input
                type="text"
                value={content.home.heroTitle}
                onChange={(e) => handleContentChange('home', 'heroTitle', e.target.value)}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Descripción Principal (Hero)</label>
              <textarea
                value={content.home.heroDescription}
                onChange={(e) => handleContentChange('home', 'heroDescription', e.target.value)}
                className="form-control"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Título de la Sección "Acerca"</label>
              <input
                type="text"
                value={content.home.aboutTitle}
                onChange={(e) => handleContentChange('home', 'aboutTitle', e.target.value)}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Contenido de la Sección "Acerca"</label>
              <textarea
                value={content.home.aboutContent}
                onChange={(e) => handleContentChange('home', 'aboutContent', e.target.value)}
                className="form-control"
                rows="5"
              />
            </div>
          </div>
        )}

        {activeSection === 'visit' && (
          <div>
            <div className="form-group">
              <label>Título de Horarios</label>
              <input
                type="text"
                value={content.visit.hoursTitle}
                onChange={(e) => handleContentChange('visit', 'hoursTitle', e.target.value)}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Contenido de Horarios</label>
              <textarea
                value={content.visit.hoursContent}
                onChange={(e) => handleContentChange('visit', 'hoursContent', e.target.value)}
                className="form-control"
                rows="3"
                placeholder="Usa saltos de línea para separar los días"
              />
            </div>

            <div className="form-group">
              <label>Título de Tarifas</label>
              <input
                type="text"
                value={content.visit.pricesTitle}
                onChange={(e) => handleContentChange('visit', 'pricesTitle', e.target.value)}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Contenido de Tarifas</label>
              <textarea
                value={content.visit.pricesContent}
                onChange={(e) => handleContentChange('visit', 'pricesContent', e.target.value)}
                className="form-control"
                rows="3"
                placeholder="Usa saltos de línea para separar las tarifas"
              />
            </div>
          </div>
        )}

        {activeSection === 'quiz' && (
          <div>
            <div className="form-group">
              <label>Título de Bienvenida al Quiz</label>
              <input
                type="text"
                value={content.quiz.welcomeTitle}
                onChange={(e) => handleContentChange('quiz', 'welcomeTitle', e.target.value)}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Texto de Bienvenida al Quiz</label>
              <textarea
                value={content.quiz.welcomeText}
                onChange={(e) => handleContentChange('quiz', 'welcomeText', e.target.value)}
                className="form-control"
                rows="4"
              />
            </div>

            <div className="form-group">
              <label>Instrucciones del Quiz</label>
              <textarea
                value={content.quiz.instructions}
                onChange={(e) => handleContentChange('quiz', 'instructions', e.target.value)}
                className="form-control"
                rows="6"
                placeholder="Escribe cada instrucción en una línea separada"
              />
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button 
            onClick={() => handleSave(activeSection)}
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </button>
          <button 
            onClick={() => window.location.reload()}
            className="btn"
          >
            Cancelar
          </button>
        </div>
      </div>

      {/* Vista previa */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
          Vista Previa Rápida
        </h4>
        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: '1.5rem', 
          borderRadius: 'var(--radius)',
          border: '1px solid #eee'
        }}>
          {activeSection === 'home' && (
            <div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                {content.home.heroTitle}
              </h3>
              <p style={{ marginBottom: '1.5rem' }}>{content.home.heroDescription}</p>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                {content.home.aboutTitle}
              </h4>
              <p>{content.home.aboutContent}</p>
            </div>
          )}

          {activeSection === 'visit' && (
            <div>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                {content.visit.hoursTitle}
              </h4>
              <pre style={{ 
                whiteSpace: 'pre-line', 
                marginBottom: '1.5rem',
                backgroundColor: 'white',
                padding: '1rem',
                borderRadius: '4px'
              }}>
                {content.visit.hoursContent}
              </pre>
              
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                {content.visit.pricesTitle}
              </h4>
              <pre style={{ 
                whiteSpace: 'pre-line',
                backgroundColor: 'white',
                padding: '1rem',
                borderRadius: '4px'
              }}>
                {content.visit.pricesContent}
              </pre>
            </div>
          )}

          {activeSection === 'quiz' && (
            <div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                {content.quiz.welcomeTitle}
              </h3>
              <p style={{ marginBottom: '1.5rem' }}>{content.quiz.welcomeText}</p>
              
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                Instrucciones:
              </h4>
              <pre style={{ 
                whiteSpace: 'pre-line',
                backgroundColor: 'white',
                padding: '1rem',
                borderRadius: '4px'
              }}>
                {content.quiz.instructions}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* Información */}
      <div style={{ 
        marginTop: '1.5rem',
        padding: '1rem',
        backgroundColor: '#f8f9fa',
        borderRadius: 'var(--radius)',
        fontSize: '0.875rem',
        color: 'var(--text-light)'
      }}>
        <p style={{ margin: 0 }}>
          <strong>Nota:</strong> Los cambios se guardarán en la base de datos y se reflejarán 
          inmediatamente en el sitio web. Usa saltos de línea (Enter) para separar párrafos o ítems en listas.
        </p>
      </div>
    </div>
  );
};

export default ContentManager;