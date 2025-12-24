import { Link } from 'react-router-dom';
import { EnvelopeIcon, PhoneIcon, GlobeAltIcon } from '@heroicons/react/24/outline';
const logo = '/logo.png';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 border-t border-accent-500/20">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
                  <img src={logo} alt="INNOQORE Logo" className="h-28 md:h-32 lg:h-36 xl:h-40 2xl:h-44 w-auto logo-transparent" />
            </div>
            <p className="text-gray-200 mb-4 leading-relaxed">
              Innovative Digital Solutions for Modern Businesses. We help startups, 
              local businesses, and growing enterprises transform their ideas into 
              powerful digital products.
            </p>
            <p className="text-accent-400 italic font-semibold">
              "Innovation At The Core"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-accent">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-accent-400 transition-colors flex items-center group">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 group-hover:bg-accent-400 transition-colors"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-accent-400 transition-colors flex items-center group">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 group-hover:bg-accent-400 transition-colors"></span>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-accent-400 transition-colors flex items-center group">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 group-hover:bg-accent-400 transition-colors"></span>
                  About
                </Link>
              </li>
              <li>
                <Link to="/internships" className="text-gray-300 hover:text-accent-400 transition-colors flex items-center group">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 group-hover:bg-accent-400 transition-colors"></span>
                  Internships
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-accent-400 transition-colors flex items-center group">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 group-hover:bg-accent-400 transition-colors"></span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-accent">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <EnvelopeIcon className="h-5 w-5 text-teal-400 mr-3 mt-1 group-hover:text-accent-400 transition-colors flex-shrink-0" />
                <a href="mailto:info@innoqore.com" className="text-gray-300 hover:text-accent-400 transition-colors">
                  info@innoqore.com
                </a>
              </li>
              <li className="flex items-start group">
                <PhoneIcon className="h-5 w-5 text-teal-400 mr-3 mt-1 group-hover:text-accent-400 transition-colors flex-shrink-0" />
                <a href="tel:+91XXXXXXXXXX" className="text-gray-300 hover:text-accent-400 transition-colors">
                  +91 XXXXXXXXXX
                </a>
              </li>
              <li className="flex items-start group">
                <GlobeAltIcon className="h-5 w-5 text-teal-400 mr-3 mt-1 group-hover:text-accent-400 transition-colors flex-shrink-0" />
                <a href="https://www.innoqore.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent-400 transition-colors">
                  www.innoqore.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent-500/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-wrap gap-4 text-sm text-gray-300">
              <p>&copy; {currentYear} INNOQORE. All rights reserved.</p>
              <Link to="/privacy" className="hover:text-accent-400 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-accent-400 transition-colors">Terms & Conditions</Link>
            </div>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <span className="text-gray-400">Made with</span>
              <span className="text-accent-400">❤️</span>
              <span className="text-gray-400">by INNOQORE</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
