import React, { useState } from 'react';


// Datos iniciales de ejemplo
const initialUsers = [
  { id: 1, name: 'Administrador Principal', email: 'admin@museo.cl', role: 'admin', createdAt: '2024-01-01' },
  { id: 2, name: 'Gestor de Contenido', email: 'contenido@museo.cl', role: 'editor', createdAt: '2024-02-15' }
];

const UserManager = () => {
  const [users, setUsers] = useState(initialUsers);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'editor'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.name.trim()) {
      toast.error('El nombre es obligatorio');
      return;
    }

    if (!formData.email.trim()) {
      toast.error('El email es obligatorio');
      return;
    }

    if (!formData.password.trim()) {
      toast.error('La contraseña es obligatoria');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Las contraseñas no coinciden');
      return;
    }

    // Verificar si el email ya existe
    if (users.some(user => user.email === formData.email)) {
      toast.error('Este email ya está registrado');
      return;
    }

    // Agregar nuevo usuario
    const newUser = {
      id: users.length + 1,
      name: formData.name,
      email: formData.email,
      role: formData.role,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setUsers([...users, newUser]);
    toast.success('Usuario creado correctamente');
    handleCancel();
  };

  const handleDelete = (id) => {
    if (id === 1) {
      toast.error('No se puede eliminar al administrador principal');
      return;
    }

    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      const updatedUsers = users.filter(user => user.id !== id);
      setUsers(updatedUsers);
      toast.success('Usuario eliminado correctamente');
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'editor'
    });
    setShowForm(false);
  };

  const roles = [
    { value: 'admin', label: 'Administrador (acceso completo)' },
    { value: 'editor', label: 'Editor (solo contenido)' }
  ];

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h3 style={{ color: 'var(--primary-color)', margin: 0 }}>
          Gestión de Usuarios Administradores
        </h3>
        <button 
          onClick={() => setShowForm(true)} 
          className="btn btn-primary"
        >
          + Nuevo Usuario
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h4 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>
            Crear Nuevo Usuario Administrador
          </h4>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nombre Completo *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Ej: Juan Pérez"
                required
              />
            </div>

            <div className="form-group">
              <label>Correo Electrónico *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Ej: usuario@museo.cl"
                required
              />
            </div>

            <div className="form-group">
              <label>Contraseña *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Mínimo 6 caracteres"
                minLength="6"
                required
              />
            </div>

            <div className="form-group">
              <label>Confirmar Contraseña *</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Repite la contraseña"
                required
              />
            </div>

            <div className="form-group">
              <label>Rol del Usuario *</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="form-control"
                required
              >
                {roles.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn btn-primary">
                Crear Usuario
              </button>
              <button type="button" onClick={handleCancel} className="btn">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de usuarios */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Fecha de Creación</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: user.id === 1 ? 'var(--primary-color)' : 'var(--secondary-color)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold'
                    }}>
                      {user.name.charAt(0)}
                    </div>
                    <span>{user.name}</span>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    backgroundColor: user.role === 'admin' ? '#d4edda' : '#fff3cd',
                    color: user.role === 'admin' ? '#155724' : '#856404'
                  }}>
                    {user.role === 'admin' ? 'Administrador' : 'Editor'}
                  </span>
                </td>
                <td>{user.createdAt}</td>
                <td>
                  {user.id !== 1 ? (
                    <button 
                      onClick={() => handleDelete(user.id)} 
                      className="btn btn-danger"
                      style={{ padding: '5px 10px', fontSize: '0.875rem' }}
                    >
                      Eliminar
                    </button>
                  ) : (
                    <span style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>
                      Usuario principal
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Información */}
      <div style={{ 
        marginTop: '1.5rem',
        padding: '1rem',
        backgroundColor: '#f8f9fa',
        borderRadius: 'var(--radius)'
      }}>
        <h5 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
          Roles y Permisos
        </h5>
        <ul style={{ margin: 0, paddingLeft: '1.5rem', fontSize: '0.875rem', color: 'var(--text-light)' }}>
          <li><strong>Administrador:</strong> Acceso completo a todas las funciones del panel.</li>
          <li><strong>Editor:</strong> Solo puede gestionar contenido y preguntas del quiz.</li>
        </ul>
      </div>
    </div>
  );
};

export default UserManager;