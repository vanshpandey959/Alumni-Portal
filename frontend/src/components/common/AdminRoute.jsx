import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Spinner from './Spinner'; // Ensure this import is correct

const AdminRoute = ({ children }) => {
  const { user, loading, isAuthenticated } = useSelector((state) => state.auth);

  // 1. Wait while authSlice is fetching the user data
  if (loading) return <Spinner fullScreen />;

  // 2. Only redirect if loading is DONE and the user isn't an admin
  if (!isAuthenticated || !user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;