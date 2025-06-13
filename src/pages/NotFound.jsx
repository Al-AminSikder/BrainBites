// src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Ghost } from 'lucide-react'; // Or any other suitable icon/image

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center bg-gray-50 p-6 rounded-lg shadow-lg">
            <Ghost size={80} className="text-indigo-500 mb-6 animate-bounce" />
            <h1 className="text-5xl font-extrabold text-gray-800 mb-4">404</h1>
            <h2 className="text-3xl font-semibold text-gray-700 mb-4">Lost in Knowledge?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md">
                It seems the article or page you're looking for doesn't exist.
                Perhaps it's been moved, deleted, or you typed the URL incorrectly.
            </p>
            <Link to="/"
                className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors duration-300 transform hover:scale-105 shadow-lg">
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;