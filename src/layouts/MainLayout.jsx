import React, { useState, useEffect, useContext, useRef } from 'react';
import { Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, Book, MessageSquare, Twitter, Linkedin, Github, Moon, Sun, User } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';

// --- Loader Component ---
const PageLoader = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-gray-950 z-[9999]">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
  </div>
);

const ProfileDropdown = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const userImage =
    user.photo ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 focus:outline-none transition-transform duration-200 hover:scale-105"
      >
        <span className="font-semibold text-gray-700 hidden md:block">{user.name}</span>
        <img
          src={userImage}
          alt={user.name}
          className="w-11 h-11 rounded-full border-2 border-indigo-500 shadow-md"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute right-0 mt-2 w-60 bg-white dark:bg-gray-900 rounded-lg shadow-xl z-50 overflow-hidden border dark:border-gray-700"
          >
            <div className="p-4 border-b bg-gray-50 dark:bg-gray-800 flex items-center gap-4">
              <img
                src={userImage}
                alt={user.name}
                className="w-14 h-14 rounded-full border-2 border-white"
              />
              <div>
                <p className="font-bold text-gray-800 dark:text-gray-200">{user.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
              </div>
            </div>
            <div className="py-2">
              <Link
                to="/my-profile"
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900 hover:text-indigo-600"
              >
                <User size={16} /> My Profile
              </Link>
              <Link
                to="/my-articles"
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900 hover:text-indigo-600"
              >
                <Book size={16} /> My Articles
              </Link>
              <Link
                to="/post-article"
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900 hover:text-indigo-600"
              >
                <MessageSquare size={16} /> Post Article
              </Link>
            </div>
            <div className="p-2 border-t bg-gray-50 dark:bg-gray-800">
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-100 dark:hover:bg-red-950 rounded-md font-semibold"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Navbar Component ---
const Navbar = ({ theme, setTheme }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout()
      .then(() => {
        toast.success('Logout successful!');
        navigate('/login');
      })
      .catch(() => {
        toast.error('Logout failed!');
      });
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 relative group ${
      isActive ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600'
    }`;

  return (
    <header className="bg-white/80 dark:bg-gray-950/90 backdrop-blur-md sticky top-0 z-40 shadow-sm border-b dark:border-gray-800">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="">
              <img
                src="https://i.ibb.co/kFxq67H/Chat-GPT-Image-Jun-12-2025-09-22-18-PM.png"
                alt="BrainBites Logo"
                className="w-62"
              />
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:justify-center md:flex-1">
            <div className="flex items-baseline space-x-6">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/articles" className={navLinkClass}>
                All Articles
              </NavLink>
              <NavLink to="/post-article" className={navLinkClass}>
                Post Article
              </NavLink>
              {user && (
                <NavLink to="/my-articles" className={navLinkClass}>
                  My Articles
                </NavLink>
              )}
            </div>
          </div>
          <div className="flex items-center justify-end" style={{ minWidth: '150px' }}>
            {/* Dark/Light Mode Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="mr-2 p-2 rounded transition-colors hover:bg-gray-200 dark:hover:bg-gray-800"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            {user ? (
              <ProfileDropdown user={user} onLogout={handleLogout} />
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors shadow-md"
                >
                  Register
                </Link>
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
  <footer className="bg-gray-900 text-white dark:bg-gray-950">
    <div className="max-w-screen-xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
      <div className="xl:grid xl:grid-cols-3 xl:gap-8">
        <div className="xl:col-span-1">
          <Link to="/" className="">
            <img
              src="https://i.ibb.co/kFxq67H/Chat-GPT-Image-Jun-12-2025-09-22-18-PM.png"
              alt="BrainBites Logo"
              className="w-62"
            />
          </Link>
          <p className="text-gray-400 text-base">
            A community-driven platform for students to share knowledge and foster innovation.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Github />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin />
            </a>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2"></div>
      </div>
      <div className="mt-12 border-t border-gray-700 pt-8">
        <p className="text-base text-gray-400 text-center">
          &copy; 2025 BrainBites. All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
);

// --- Main Layout ---
const MainLayout = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const location = useLocation();

  // Loader management
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Show loader on every route change for at least 1s
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 font-sans transition-colors">
      <Toaster position="top-center" reverseOrder={false} />
      <Navbar theme={theme} setTheme={setTheme} />
      {loading && <PageLoader />}
      <main className="flex-grow">
        {!loading && (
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
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;