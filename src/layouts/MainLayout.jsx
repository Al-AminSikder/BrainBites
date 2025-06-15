import React, { useState, useEffect, useContext, useRef } from 'react';
import { Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogOut,
  Book,
  MessageSquare,
  Twitter,
  Linkedin,
  Github,
  Moon,
  Sun,
  User,
  Menu,
  X,
  Mail,
  BookOpen,
  Users,
} from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';

// --- Dark Mode Toggle Button ---
function DarkModeToggle() {
  const [dark, setDark] = useState(() => {
    // Try to use previously selected theme or system preference
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark'); // for Tailwind
      document.body.classList.add('dark-mode');        // for custom CSS
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  return (
    <button
      aria-label="Toggle Dark Mode"
      onClick={() => setDark((prev) => !prev)}
      className="p-2 rounded transition-colors hover:bg-gray-200 dark:hover:bg-gray-800"
      type="button"
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

// --- Loader Component ---
const PageLoader = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-gray-950 z-[9999]">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
  </div>
);

const ProfileDropdown = ({ user, onLogout, closeMenu }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownTimeout = useRef(null);

  const userImage =
    user.photo ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`;

  // Open dropdown on mouse enter, close on mouse leave (with small delay for smoothness)
  const handleMouseEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => setIsOpen(false), 120);
  };

  useEffect(() => {
    // Cleanup timer on unmount
    return () => {
      if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    };
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className="flex items-center gap-3 focus:outline-none transition-transform duration-200 hover:scale-105"
        tabIndex={0}
        type="button"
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
                onClick={closeMenu}
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900 hover:text-indigo-600"
              >
                <User size={16} /> My Profile
              </Link>
              <Link
                to="/my-articles"
                onClick={closeMenu}
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900 hover:text-indigo-600"
              >
                <Book size={16} /> My Articles
              </Link>
              <Link
                to="/post-article"
                onClick={closeMenu}
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900 hover:text-indigo-600"
              >
                <MessageSquare size={16} /> Post Article
              </Link>
            </div>
            <div className="p-2 border-t bg-gray-50 dark:bg-gray-800">
              <button
                onClick={() => { onLogout(); if (closeMenu) closeMenu(); }}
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
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);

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
    `px-3 py-2 rounded-md text-base font-semibold transition-all duration-300 relative group ${
      isActive ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-700 dark:text-gray-300 hover:text-indigo-600'
    }`;

  // Close mobile menu when navigating
  const handleCloseMenu = () => setMobileMenu(false);

  return (
    <header className="bg-white/80 dark:bg-gray-950/90 backdrop-blur-md sticky top-0 z-40 shadow-sm border-b dark:border-gray-800">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="">
              <img
                src="https://i.ibb.co/kFxq67H/Chat-GPT-Image-Jun-12-2025-09-22-18-PM.png"
                alt="BrainBites Logo"
                className="w-48 md:w-56"
              />
            </Link>
          </div>
          {/* Hamburger for mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Toggle navigation"
            >
              {mobileMenu ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
          {/* Desktop nav */}
          <div className="hidden md:flex md:items-center md:justify-center md:flex-1">
            <div className="flex items-baseline space-x-8">
              <NavLink to="/" className={navLinkClass}>Home</NavLink>
              <NavLink to="/articles" className={navLinkClass}>All Articles</NavLink>
              <NavLink to="/post-article" className={navLinkClass}>Post Article</NavLink>
              {user && (
                <NavLink to="/my-articles" className={navLinkClass}>
                  My Articles
                </NavLink>
              )}
            </div>
          </div>
          {/* Desktop right actions */}
          <div className="hidden md:flex items-center justify-end gap-2" style={{ minWidth: '150px' }}>
            <DarkModeToggle />
            {user ? (
              <ProfileDropdown user={user} onLogout={handleLogout} />
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-base font-semibold text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-base font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors shadow-md"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.nav
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.23 }}
            className="md:hidden absolute top-24 left-0 w-full bg-white dark:bg-gray-950 z-40 shadow-lg border-b border-gray-200 dark:border-gray-800"
          >
            <div className="flex flex-col px-4 py-4 space-y-1">
              <NavLink to="/" className={navLinkClass} onClick={handleCloseMenu}>Home</NavLink>
              <NavLink to="/articles" className={navLinkClass} onClick={handleCloseMenu}>All Articles</NavLink>
              <NavLink to="/post-article" className={navLinkClass} onClick={handleCloseMenu}>Post Article</NavLink>
              {user && (
                <NavLink to="/my-articles" className={navLinkClass} onClick={handleCloseMenu}>
                  My Articles
                </NavLink>
              )}
              <div className="flex items-center mt-4 mb-1">
                <DarkModeToggle />
                {user ? (
                  <ProfileDropdown user={user} onLogout={handleLogout} closeMenu={handleCloseMenu} />
                ) : (
                  <div className="flex items-center space-x-2">
                    <Link
                      to="/login"
                      className="px-4 py-2 text-base font-semibold text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200 transition-colors"
                      onClick={handleCloseMenu}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="px-4 py-2 text-base font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors shadow-md"
                      onClick={handleCloseMenu}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

// --- Unique/Nice Footer Component ---
const Footer = () => (
  <footer className="bg-gradient-to-r from-indigo-900 via-fuchsia-900 to-indigo-900 text-white pt-10 pb-4">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Logo & Description: 1/3 width on desktop */}
        <div className="md:col-span-4 flex flex-col md:justify-start md:items-start items-center text-center md:text-left">
          <div className="flex items-center md:items-start md:justify-start justify-center w-full mb-0">
            <Link to="/">
              <img
                src="https://i.ibb.co/kFxq67H/Chat-GPT-Image-Jun-12-2025-09-22-18-PM.png"
                alt="BrainBites Logo"
                className="w-64 md:w-80"
                style={{ minWidth: 160 }}
              />
            </Link>
          </div>
        </div>
        {/* Quick Links */}
        <div className="md:col-span-2 flex flex-col items-center md:items-start">
          <h3 className="font-bold text-lg mb-2 text-fuchsia-200">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/" className="hover:underline hover:text-fuchsia-400 transition">Home</Link>
            </li>
            <li>
              <Link to="/articles" className="hover:underline hover:text-fuchsia-400 transition">All Articles</Link>
            </li>
            <li>
              <Link to="/categories" className="hover:underline hover:text-fuchsia-400 transition">Categories</Link>
            </li>
            <li>
              <Link to="/my-articles" className="hover:underline hover:text-fuchsia-400 transition">My Articles</Link>
            </li>
            <li>
              <Link to="/post-article" className="hover:underline hover:text-fuchsia-400 transition">Post Article</Link>
            </li>
          </ul>
        </div>
        {/* Community */}
        <div className="md:col-span-3 flex flex-col items-center md:items-start">
          <h3 className="font-bold text-lg mb-2 text-fuchsia-200">Community</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/contributors" className="hover:underline hover:text-fuchsia-400 transition flex items-center gap-2">
                <Users size={16} /> Contributors
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline hover:text-fuchsia-400 transition flex items-center gap-2">
                <BookOpen size={16} /> About Us
              </Link>
            </li>
            <li>
              <a href="mailto:contact@brainbites.com" className="hover:underline hover:text-fuchsia-400 transition flex items-center gap-2">
                <Mail size={16} /> Contact
              </a>
            </li>
          </ul>
        </div>
        {/* Socials */}
        <div className="md:col-span-3 flex flex-col items-center md:items-start">
          <h3 className="font-bold text-lg mb-2 text-fuchsia-200">Connect</h3>
          <div className="flex gap-4 md:justify-start justify-center">
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-fuchsia-400 transition">
              <Twitter size={24} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-fuchsia-400 transition">
              <Linkedin size={24} />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-fuchsia-400 transition">
              <Github size={24} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-fuchsia-900/40 mt-8 pt-4 text-center text-xs text-fuchsia-200">
        &copy; {new Date().getFullYear()} BrainBites &mdash; Built for students, by students. All rights reserved.
      </div>
    </div>
  </footer>
);

// --- Main Layout ---
const MainLayout = () => {
  const location = useLocation();

  // Loader management
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Show loader on every route change for at least 0.5s
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 font-sans transition-colors">
      <Toaster position="top-center" reverseOrder={false} />
      <Navbar />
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