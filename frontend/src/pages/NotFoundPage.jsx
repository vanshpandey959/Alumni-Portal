import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center text-center p-4">
    <div>
      <p className="text-8xl mb-4">🎓</p>
      <h1 className="text-6xl font-bold text-blue-600 mb-2">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h2>
      <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn-primary px-8 py-3 text-base">Go Home</Link>
    </div>
  </div>
);

export default NotFoundPage;