// client/src/layouts/MainLayout.jsx
import React, { useState, useContext, useEffect, useRef } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, Settings, Sun, Moon } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';

// --- Profile Dropdown Component ---
const ProfileDropdown = ({ user, onLogout }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-3 focus:outline-none">
                <span className="font-semibold text-gray-700 hidden md:block">{user.name}</span>
                <img src={user.photo || `https://ui-avatars.com/api/?name=${user.name}&background=random`} alt={user.name} className="w-10 h-10 rounded-full border-2 border-indigo-500"/>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-50 overflow-hidden"
                    >
                        <div className="p-4 border-b">
                            <p className="font-bold text-gray-800">{user.name}</p>
                            <p className="text-sm text-gray-500 truncate">{user.email}</p>
                        </div>
                        <div className="py-2">
                             <Link to="/my-articles" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50"> <User size={16}/> My Articles</Link>
                             <Link to="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50"> <Settings size={16}/> Settings</Link>
                        </div>
                        <div className="p-2 border-t">
                             <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-md"> <LogOut size={16}/> Logout </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};


// --- Navbar Component ---
const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout().then(() => navigate('/login'));
    };
    
    const navLinkClass = ({ isActive }) =>
        `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            isActive ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-indigo-100 hover:text-indigo-600'
        }`;

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Left: Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-500">
                            BrainBites
                        </Link>
                    </div>

                    {/* Center: Navigation Links */}
                    <div className="hidden md:flex md:items-center md:justify-center md:flex-1">
                        <div className="flex items-baseline space-x-4">
                            <NavLink to="/" className={navLinkClass}>Home</NavLink>
                            <NavLink to="/articles" className={navLinkClass}>All Articles</NavLink>
                            <NavLink to="/post-article" className={navLinkClass}>Post Article</NavLink>
                        </div>
                    </div>

                    {/* Right: Auth buttons or Profile Dropdown */}
                    <div className="flex items-center justify-end" style={{minWidth: '150px'}}>
                        {user ? (
                            <ProfileDropdown user={user} onLogout={handleLogout} />
                        ) : (
                            <div className="hidden md:flex items-center space-x-2">
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200">Login</Link>
                                <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700">Register</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

// --- Footer Component ---
const Footer = () => (
  <footer className="bg-gray-900 text-white">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
            <h3 className="text-3xl font-bold">BrainBites</h3>
            <p className="mt-2 text-gray-400">A place for students to share knowledge and grow together.</p>
        </div>
        <div className="mt-8 flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-white">About</a>
            <a href="#" className="text-gray-400 hover:text-white">Contact</a>
            <a href="#" className="text-gray-400 hover:text-white">Terms</a>
        </div>
        <p className="mt-8 text-center text-gray-500">&copy; 2025 BrainBites. All rights reserved.</p>
    </div>
  </footer>
);

// --- Main Layout ---
const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
            <Navbar />
            <main className="flex-grow">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;