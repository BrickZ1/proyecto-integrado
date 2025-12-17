import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children, isAuthenticated }) => {
  if (!isAuthenticated) {
    // Redirigir al login si no está autenticado
    return <Navigate to="/admin/login" />;
  }

  return children;
};

export default PrivateRoute;