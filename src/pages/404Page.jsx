import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="text-center p-6 bg-white rounded-lg shadow-md">
        <img
          src="https://i.ibb.co/kFxq67H/Chat-GPT-Image-Jun-12-2025-09-22-18-PM.png"
          alt="404 Not Found"
          className="mx-auto mb-6 w-64"
        />
        <h1 className="text-4xl font-bold text-indigo-600">Lost in Knowledge?</h1>
        <p className="text-lg text-gray-600 mt-4">Oops! The page you're looking for doesn't exist.</p>
        <button
          onClick={handleBackToHome}
          className="mt-6 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;
