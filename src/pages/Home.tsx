import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Home: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    setIsLoaded(true);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Hero Section with Parallax */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          <img 
            src="/HomePage.jpg" 
            alt="Luxury Door Collection" 
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 ${isDarkMode ? 'bg-black bg-opacity-60' : 'bg-black bg-opacity-40'} transition-opacity duration-300`}></div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-green-400 opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-green-500 opacity-10 rounded-full animate-pulse delay-75"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-300 opacity-10 rounded-full animate-pulse delay-150"></div>
        </div>
        
        <div className={`relative z-10 text-center text-white px-4 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="block animate-slide-in-left">Architectural</span>
            <span className="block text-green-400 animate-slide-in-right">Excellence</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed animate-fade-in">
            Transform your space with our premium collection of handcrafted doors and windows. 
            <span className="block mt-2 text-green-300">Where craftsmanship meets innovation.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <Link 
              to="/designs" 
              className="group bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/30 inline-block relative overflow-hidden"
            >
              <span className="relative z-10">Explore Collection</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </Link>
            <Link 
              to="/contact" 
              className="group border-2 border-green-400 text-green-400 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-400 hover:text-white transition-all duration-300 transform hover:scale-105 inline-block relative overflow-hidden"
            >
              <span className="relative z-10">Get Quote</span>
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </Link>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Custom Animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fade-in-up {
            0% {
              opacity: 0;
              transform: translateY(30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slide-in-left {
            0% {
              opacity: 0;
              transform: translateX(-50px);
            }
            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes slide-in-right {
            0% {
              opacity: 0;
              transform: translateX(50px);
            }
            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes fade-in {
            0% {
              opacity: 0;
            }
            100% {
              opacity: 1;
            }
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }
          
          @keyframes pulse-glow {
            0%, 100% {
              box-shadow: 0 0 20px rgba(34, 197, 94, 0.3);
            }
            50% {
              box-shadow: 0 0 40px rgba(34, 197, 94, 0.6);
            }
          }
          
          .animate-fade-in-up {
            animation: fade-in-up 1s ease-out forwards;
          }
          
          .animate-slide-in-left {
            animation: slide-in-left 1s ease-out forwards;
          }
          
          .animate-slide-in-right {
            animation: slide-in-right 1s ease-out 0.3s forwards;
            opacity: 0;
          }
          
          .animate-fade-in {
            animation: fade-in 1s ease-out 0.6s forwards;
            opacity: 0;
          }
          
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          
          .animate-pulse-glow {
            animation: pulse-glow 2s ease-in-out infinite;
          }
        `
      }} />

      {/* Stats Section with Enhanced Design */}
      <section className={`py-20 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300 relative overflow-hidden`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${isDarkMode ? '#10b981' : '#059669'} 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-4`}>
              Trusted by <span className="text-green-400">Industry Leaders</span>
            </h2>
            <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-lg`}>Our numbers speak for themselves</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className={`group text-center p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg`}>
              <div className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'} mb-2 group-hover:animate-pulse-glow transition-all duration-300`}>500+</div>
              <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>Projects Completed</div>
              <div className="mt-2 h-1 w-16 bg-green-400 mx-auto rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
            <div className={`group text-center p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg`}>
              <div className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'} mb-2 group-hover:animate-pulse-glow transition-all duration-300`}>25+</div>
              <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>Design Options</div>
              <div className="mt-2 h-1 w-16 bg-green-400 mx-auto rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
            <div className={`group text-center p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg`}>
              <div className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'} mb-2 group-hover:animate-pulse-glow transition-all duration-300`}>10+</div>
              <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>Years Experience</div>
              <div className="mt-2 h-1 w-16 bg-green-400 mx-auto rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
            <div className={`group text-center p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg`}>
              <div className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'} mb-2 group-hover:animate-pulse-glow transition-all duration-300`}>98%</div>
              <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>Client Satisfaction</div>
              <div className="mt-2 h-1 w-16 bg-green-400 mx-auto rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Enhanced Design */}
      <section className={`py-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300 relative`}>
        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-400 opacity-5 rounded-full animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-green-500 opacity-5 rounded-full animate-float delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-4 transition-colors duration-300`}>
              Why Choose <span className="text-green-400">Design Doors</span>
            </h2>
            <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-xl max-w-3xl mx-auto`}>
              Discover the perfect blend of quality, innovation, and craftsmanship
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className={`group relative ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl overflow-hidden`}>
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative p-8">
                <div className={`w-24 h-24 ${isDarkMode ? 'bg-green-900' : 'bg-green-100'} rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-500`}>
                  <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-green-400 transition-colors duration-300`}>Premium Quality</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed mb-6`}>Crafted with the finest materials and meticulous attention to detail for lasting durability</p>
                
                {/* Feature Points */}
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Premium materials</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Expert craftsmanship</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Long-lasting durability</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={`group relative ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl overflow-hidden`}>
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative p-8">
                <div className={`w-24 h-24 ${isDarkMode ? 'bg-green-900' : 'bg-green-100'} rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-500`}>
                  <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-green-400 transition-colors duration-300`}>Custom Designs</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed mb-6`}>Tailored solutions to match your unique style and architectural requirements</p>
                
                {/* Feature Points */}
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Personalized approach</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Unique styles</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Flexible options</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={`group relative ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl overflow-hidden`}>
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative p-8">
                <div className={`w-24 h-24 ${isDarkMode ? 'bg-green-900' : 'bg-green-100'} rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-500`}>
                  <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-green-400 transition-colors duration-300`}>Expert Craftsmanship</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed mb-6`}>Years of experience and passion reflected in every detail we create</p>
                
                {/* Feature Points */}
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Skilled artisans</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Attention to detail</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Passionate team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className={`py-20 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 ${isDarkMode ? 'text-white' : 'text-gray-800'} transition-colors duration-300`}>
            Explore Our <span className="text-green-400">Categories</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Link to="/designs?category=Windows" className="group">
              <div className={`rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">Windows</span>
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Window Designs</h3>
                  <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>Beautiful windows for natural lighting and ventilation</p>
                  <span className="text-green-500 font-semibold group-hover:text-green-400 transition-colors duration-300">
                    View Collection →
                  </span>
                </div>
              </div>
            </Link>
            
            <Link to="/designs?category=Doors" className="group">
              <div className={`rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">Doors</span>
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Door Designs</h3>
                  <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>Premium wood craftsmanship and timeless finishes</p>
                  <span className="text-green-500 font-semibold group-hover:text-green-400 transition-colors duration-300">
                    View Collection →
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-800'} text-white transition-colors duration-300`}>
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="text-green-400">Transform</span> Your Space?
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Get in touch with our experts to discuss your requirements and bring your vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/30 inline-block"
            >
              Contact Us Today
            </Link>
            <Link 
              to="/designs" 
              className="border-2 border-green-400 text-green-400 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-400 hover:text-white transition-all duration-300 transform hover:scale-105 inline-block"
            >
              Browse Designs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
