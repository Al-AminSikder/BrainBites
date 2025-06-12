// client/src/layouts/MainLayout.jsx
import React, { useState, useContext, useEffect, useRef } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, Settings, Book, MessageSquare, Twitter, Linkedin, Github, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import { Toaster } from 'react-hot-toast';

// --- Profile Dropdown Component ---
const ProfileDropdown = ({ user, onLogout }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    
    // THE FIX IS HERE: The fallback URL in the `src` attribute
    const userImage = user.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`;

    return (
        <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-3 focus:outline-none transition-transform duration-200 hover:scale-105">
                <span className="font-semibold text-gray-700 hidden md:block">{user.name}</span>
                <img src={userImage} alt={user.name} className="w-11 h-11 rounded-full border-2 border-indigo-500 shadow-md"/>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute right-0 mt-2 w-60 bg-white rounded-lg shadow-xl z-50 overflow-hidden border"
                    >
                         <div className="p-4 border-b bg-gray-50 flex items-center gap-4">
                            <img src={userImage} alt={user.name} className="w-14 h-14 rounded-full border-2 border-white"/>
                            <div>
                                <p className="font-bold text-gray-800">{user.name}</p>
                                <p className="text-sm text-gray-500 truncate">{user.email}</p>
                            </div>
                        </div>
                        <div className="py-2">
                             <Link to="/my-articles" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"> <Book size={16}/> My Articles</Link>
                             <Link to="/post-article" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"> <MessageSquare size={16}/> Post Article</Link>
                        </div>
                        <div className="p-2 border-t bg-gray-50">
                             <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-100 rounded-md font-semibold"> <LogOut size={16}/> Logout </button>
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

    const handleLogout = () => logout().then(() => navigate('/login'));
    
    const navLinkClass = ({ isActive }) =>
        `px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group ${
            isActive ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 hover:text-indigo-600'
        }`;

    return (
         <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm border-b">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-500">
                            BrainBites
                        </Link>
                    </div>
                    <div className="hidden md:flex md:items-center md:justify-center md:flex-1">
                        <div className="flex items-baseline space-x-6">
                            <NavLink to="/" className={navLinkClass}>Home</NavLink>
                            <NavLink to="/articles" className={navLinkClass}>All Articles</NavLink>
                            <NavLink to="/post-article" className={navLinkClass}>Post Article</NavLink>
                            { user && <NavLink to="/my-articles" className={navLinkClass}>My Articles</NavLink> }
                        </div>
                    </div>
                    <div className="flex items-center justify-end" style={{minWidth: '150px'}}>
                        {user ? ( <ProfileDropdown user={user} onLogout={handleLogout} /> ) : (
                            <div className="hidden md:flex items-center space-x-2">
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200 transition-colors">Login</Link>
                                <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors shadow-md">Register</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

// --- Footer Component with Social Icons ---
const Footer = () => (
  <footer className="bg-gray-900 text-white">
    <div className="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
            <div className="space-y-8 xl:col-span-1">
                <h3 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">BrainBites</h3>
                <p className="text-gray-400 text-base">A community-driven platform for students to share knowledge and foster innovation.</p>
                <div className="flex space-x-6">
                    <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter /></a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github /></a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin /></a>
                </div>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
                {/* Add footer links if needed */}
            </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8">
            <p className="text-base text-gray-400 text-center">&copy; 2025 BrainBites. All Rights Reserved.</p>
        </div>
    </div>
  </footer>
);

// --- Main Layout ---
const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
            <Toaster position="top-center" reverseOrder={false} />
            <Navbar />
            <main className="flex-grow">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.25 }}
                        className="container mx-auto px-4 py-8"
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