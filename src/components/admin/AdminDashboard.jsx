import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import QuestionManager from './QuestionManager';
import UserManager from './UserManager';
import ContentManager from './ContentManager';

const AdminDashboard = ({ user, logout }) => {
  const [activeTab, setActiveTab] = useState('questions');

  const tabs = [
    { id: 'questions', label: 'Preguntas del Quiz'},
    { id: 'users', label: 'Usuarios Admin'},
    { id: 'content', label: 'Contenido Web'},
    { id: 'stats', label: 'Estadísticas'}
  ];

  return (
    <section className="section">
      <div className="container">
        {/* Header del Dashboard */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h2 className="section-title" style={{ margin: 0, textAlign: 'left' }}>
              Panel de Administración
            </h2>
            <p style={{ color: 'var(--text-light)' }}>
              Bienvenido, {user?.name} - Gestiona el contenido del museo
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={logout} 
              className="btn btn-danger"
              style={{ padding: '10px 20px' }}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {/* Tabs de navegación */}
          <div style={{ 
            display: 'flex', 
            borderBottom: '2px solid #eee',
            backgroundColor: '#f8f9fa'
          }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1,
                  padding: '1rem',
                  border: 'none',
                  backgroundColor: activeTab === tab.id ? 'white' : 'transparent',
                  borderBottom: activeTab === tab.id ? '2px solid var(--primary-color)' : 'none',
                  fontWeight: activeTab === tab.id ? '600' : '400',
                  color: activeTab === tab.id ? 'var(--primary-color)' : 'var(--text-light)',
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Contenido de las tabs */}
          <div style={{ padding: '2rem' }}>
            {activeTab === 'questions' && <QuestionManager />}
            {activeTab === 'users' && <UserManager />}
            {activeTab === 'content' && <ContentManager />}
            {activeTab === 'stats' && (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                  Estadísticas (Próximamente)
                </h3>
                <p style={{ color: 'var(--text-light)' }}>
                  Esta sección mostrará estadísticas sobre las visitas al sitio web, 
                  resultados del quiz y otras métricas importantes.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Información rápida */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1rem',
          marginTop: '2rem'
        }}>
          <div className="card">
            <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
              Accesos Rápidos
            </h4>
            <ul style={{ listStyle: 'none' }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/" style={{ color: 'var(--text-color)' }}>Ver Sitio Web</Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/quiz" style={{ color: 'var(--text-color)' }}>Probar Quiz</Link>
              </li>
              <li>
                <a 
                  href="https://angosturadelbiobio.cl/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-color)' }}
                >
                  Sitio Oficial
                </a>
              </li>
            </ul>
          </div>

          <div className="card">
            <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
              Información del Sistema
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
              <strong>Usuario:</strong> {user?.email}<br />
              <strong>Rol:</strong> {user?.role}<br />
              <strong>Último acceso:</strong> Hoy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;