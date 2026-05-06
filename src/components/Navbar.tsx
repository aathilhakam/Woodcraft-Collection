import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Navbar: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className={`${isDarkMode ? 'bg-gray-900' : 'bg-white'} shadow-lg transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className={`flex items-center space-x-1 ${isDarkMode ? 'text-white' : 'text-gray-900'} transition-colors duration-300`}>
              <img 
                src="/images/logo.png" 
                alt="Woodcraft Collection Logo" 
                className="h-10 w-auto"
              />
              <span className="text-2xl font-bold">Woodcraft Collection</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-8">
            <Link 
              to="/" 
              className={`${isDarkMode ? 'text-gray-300 hover:text-green-500' : 'text-gray-700 hover:text-green-600'} px-3 py-2 rounded-md text-sm font-medium transition duration-300`}
            >
              Home
            </Link>
            <Link 
              to="/designs" 
              className={`${isDarkMode ? 'text-gray-300 hover:text-green-500' : 'text-gray-700 hover:text-green-600'} px-3 py-2 rounded-md text-sm font-medium transition duration-300`}
            >
              Designs
            </Link>
            <Link 
              to="/about" 
              className={`${isDarkMode ? 'text-gray-300 hover:text-green-500' : 'text-gray-700 hover:text-green-600'} px-3 py-2 rounded-md text-sm font-medium transition duration-300`}
            >
              About Us
            </Link>
            <Link 
              to="/contact" 
              className={`${isDarkMode ? 'text-gray-300 hover:text-green-500' : 'text-gray-700 hover:text-green-600'} px-3 py-2 rounded-md text-sm font-medium transition duration-300`}
            >
              Contact Us
            </Link>
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gray-800 text-green-400 hover:bg-gray-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
            
            <Link 
              to="/contact"
              className="bg-green-500 text-black px-4 py-2 rounded-md text-sm font-medium hover:bg-green-400 transition duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
