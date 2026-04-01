import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Spinner from './Spinner';

const ProtectedRoute = ({ children }) => {
  const { token, loading, isAuthenticated } = useSelector((state) => state.auth);

  if (loading) return <Spinner fullScreen />;
  if (!token && !isAuthenticated) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;