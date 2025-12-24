import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getUserData, logoutUser } from '../utils/auth';
import { UserIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
const logo = '/logo.png';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setUser(getUserData());
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/internships', label: 'Internships' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-primary-900/98 backdrop-blur-2xl border-b border-accent-500/30' 
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-14 md:h-16 lg:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center group"
            aria-label="INNOQORE Home"
          >
            <img 
              src={logo} 
              alt="INNOQORE Logo" 
              className="h-28 md:h-32 lg:h-36 xl:h-40 2xl:h-44 w-auto transition-all duration-500 group-hover:scale-110 logo-transparent"
              loading="eager"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-bold text-base transition-all duration-300 relative px-2 py-1 ${
                  isActive(link.path)
                    ? 'text-accent-400'
                    : 'text-gray-200 hover:text-accent-400'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-accent-500 via-accent-400 to-teal-500 rounded-full"></span>
                )}
              </Link>
            ))}
            {user ? (
              <div className="flex items-center gap-6">
                <Link
                  to="/profile"
                  className={`flex items-center gap-2 transition-colors relative px-2 py-1 ${
                    isActive('/profile')
                      ? 'text-accent-400'
                      : 'text-gray-200 hover:text-accent-400'
                  }`}
                >
                  <UserIcon className="h-5 w-5" />
                  <span className="font-semibold hidden md:inline">{user.name}</span>
                  {isActive('/profile') && (
                    <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-accent-500 via-accent-400 to-teal-500 rounded-full"></span>
                  )}
                </Link>
                <button
                  onClick={() => {
                    logoutUser();
                    window.location.href = '/';
                  }}
                  className="flex items-center gap-2 text-gray-200 hover:text-red-400 transition-colors font-bold"
                >
                  <ArrowRightOnRectangleIcon className="h-5 w-5" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-200 hover:text-accent-400 transition-colors font-bold"
                >
                  Login
                </Link>
                <Link
                  to="/contact"
                  className="btn-primary text-base px-8 py-3"
                >
                  <span className="relative z-10">Get Started</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-200 hover:text-accent-400 focus:outline-none transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div 
            id="mobile-menu"
            className="md:hidden py-4 space-y-4 bg-primary-900/98 backdrop-blur-md rounded-b-2xl border-t border-accent-500/20"
            role="menu"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block font-semibold transition-colors duration-200 px-4 py-2 rounded-lg ${
                  isActive(link.path)
                    ? 'text-accent-400 bg-accent-500/10'
                    : 'text-gray-200 hover:text-accent-400 hover:bg-primary-800'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block btn-primary text-center mx-4"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
