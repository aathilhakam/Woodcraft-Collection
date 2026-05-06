import React, { useEffect } from 'react';

const Login: React.FC = () => {
  useEffect(() => {
    // Redirect to Google OAuth
    window.location.href = 'http://localhost:5001/auth/google';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-2xl text-gray-600 mb-4">Redirecting to login...</div>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      </div>
    </div>
  );
};

export default Login;
