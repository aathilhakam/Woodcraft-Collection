// pages/Windows.tsx
import React from 'react';
import ProductGrid from '../components/ProductGrid';
import { useTheme } from '../contexts/ThemeContext';

const Windows: React.FC = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 to-gray-100'
    }`}>
      {/* Hero Section */}
      <div className={`relative h-96 overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-blue-800 to-cyan-800' 
          : 'bg-gradient-to-r from-blue-600 to-cyan-600'
      }`}>
        <div className="absolute inset-0 bg-black/20">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse delay-75"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full mb-6">
              <span className="text-white text-sm font-medium">✨ Premium Collection</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              <span className="block">Modern</span>
              <span className="block text-cyan-300">Windows</span>
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Transform your space with our premium window designs that blend natural light with contemporary aesthetics
            </p>
          </div>
        </div>
      </div>

      {/* Product Grid Section */}
      <div className="py-16">
        <ProductGrid 
          category="Windows" 
          title="Premium Windows Collection"
          subtitle="Elegant designs for natural light & beauty"
        />
      </div>

      {/* Features Section */}
      <div className={`py-16 transition-colors duration-300 ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className={`text-3xl font-bold text-center mb-12 ${
            isDarkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Why Choose Our <span className="text-blue-600">Windows</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className={`text-center p-6 rounded-xl border transition-colors duration-300 ${
              isDarkMode 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100'
            }`}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"></path>
                </svg>
              </div>
              <h3 className={`text-xl font-semibold mb-3 ${
                isDarkMode ? 'text-white' : 'text-gray-800'
              }`}>Natural Light</h3>
              <p className={
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }>Maximize natural illumination with our carefully designed window layouts</p>
            </div>
            
            <div className={`text-center p-6 rounded-xl border transition-colors duration-300 ${
              isDarkMode 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100'
            }`}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className={`text-xl font-semibold mb-3 ${
                isDarkMode ? 'text-white' : 'text-gray-800'
              }`}>Premium Quality</h3>
              <p className={
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }>Built with the finest materials for durability and performance</p>
            </div>
            
            <div className={`text-center p-6 rounded-xl border transition-colors duration-300 ${
              isDarkMode 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-100'
            }`}>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                </svg>
              </div>
              <h3 className={`text-xl font-semibold mb-3 ${
                isDarkMode ? 'text-white' : 'text-gray-800'
              }`}>Modern Design</h3>
              <p className={
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }>Contemporary styles that enhance your home's aesthetic appeal</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className={`py-16 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-blue-800 to-cyan-800' 
          : 'bg-gradient-to-r from-blue-600 to-cyan-600'
      }`}>
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let our experts help you choose the perfect windows for your home
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-colors duration-300 transform hover:scale-105">
            Get Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Windows;