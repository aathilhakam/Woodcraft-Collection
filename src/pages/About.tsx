import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const About: React.FC = () => {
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
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-green-400 to-green-600'}`}></div>
        </div>
        
        <div className={`relative z-10 text-center text-white px-4 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            About <span className="text-green-300">Design Doors</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Crafting Excellence in Every Door Since 2013
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Our Story Section */}
        <section className={`mb-20 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className={`rounded-2xl shadow-xl p-12 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
            <div className="text-center mb-12">
              <h2 className={`text-4xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Our <span className="text-green-400">Story</span>
              </h2>
              <div className={`w-24 h-1 bg-green-400 mx-auto rounded-full`}></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className={`text-lg leading-relaxed mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  At Design Doors, we have been transforming spaces with exceptional door designs for over a decade. 
                  Our passion for craftsmanship and innovation has made us a trusted name in the industry, serving 
                  homeowners and businesses with premium door solutions.
                </p>
                <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  We believe that doors are not just functional elements but statements of style and personality. 
                  That's why we dedicate ourselves to creating designs that blend aesthetics, durability, and functionality.
                </p>
              </div>
              <div className="relative">
                <div className={`absolute inset-0 ${isDarkMode ? 'bg-green-900' : 'bg-green-100'} rounded-2xl transform rotate-3`}></div>
                <div className={`relative ${isDarkMode ? 'bg-gray-700' : 'bg-green-50'} rounded-2xl p-8 border-2 border-green-400`}>
                  <div className="text-center">
                    <div className="text-6xl font-bold text-green-400 mb-2">2013</div>
                    <div className={`text-xl font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Founded</div>
                    <div className={`mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Starting a journey of excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className={`mb-20 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '10+', label: 'Years of Experience', color: 'blue' },
              { number: '500+', label: 'Happy Customers', color: 'green' },
              { number: '50+', label: 'Design Options', color: 'purple' },
              { number: '98%', label: 'Satisfaction Rate', color: 'orange' }
            ].map((stat, index) => (
              <div key={index} className={`group relative ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl overflow-hidden`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative text-center">
                  <div className={`text-5xl font-bold text-${stat.color}-400 mb-4 group-hover:animate-pulse transition-all duration-300`}>{stat.number}</div>
                  <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-${stat.color}-400 transition-colors duration-300`}>{stat.label}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Mission & Values */}
        <section className={`mb-20 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className={`rounded-2xl shadow-xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 ${isDarkMode ? 'bg-green-900' : 'bg-green-100'} rounded-2xl flex items-center justify-center mr-4`}>
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Our Mission</h2>
              </div>
              <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                To provide exceptional door solutions that enhance the beauty and security of every space, 
                while delivering unparalleled customer service and craftsmanship.
              </p>
            </div>

            {/* Vision */}
            <div className={`rounded-2xl shadow-xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 ${isDarkMode ? 'bg-blue-900' : 'bg-blue-100'} rounded-2xl flex items-center justify-center mr-4`}>
                  <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                </div>
                <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Our Vision</h2>
              </div>
              <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                To be the leading provider of innovative door designs, setting industry standards for quality, 
                creativity, and customer satisfaction worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Values Grid */}
        <section className={`mb-20 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="text-center mb-12">
            <h2 className={`text-4xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              Our <span className="text-green-400">Values</span>
            </h2>
            <div className={`w-24 h-1 bg-green-400 mx-auto rounded-full`}></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Quality', color: 'blue', description: 'We never compromise on quality materials or craftsmanship' },
              { icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4', title: 'Innovation', color: 'green', description: 'Continuously evolving our designs to meet modern needs' },
              { icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', title: 'Customer Focus', color: 'purple', description: 'Your satisfaction is our top priority' },
              { icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', title: 'Integrity', color: 'orange', description: 'Honest business practices and transparent pricing' }
            ].map((value, index) => (
              <div key={index} className={`group relative ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-8 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl overflow-hidden`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-${value.color}-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative">
                  <div className={`w-16 h-16 ${isDarkMode ? `bg-${value.color}-900` : `bg-${value.color}-100`} rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-500`}>
                    <svg className={`w-8 h-8 text-${value.color}-500`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={value.icon}></path>
                    </svg>
                  </div>
                  <h3 className={`text-xl font-bold mb-3 text-center ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-${value.color}-400 transition-colors duration-300`}>{value.title}</h3>
                  <p className={`text-center ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className={`mb-20 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className={`relative rounded-2xl shadow-2xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-green-400 to-green-600'}`}>
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-black opacity-20"></div>
              <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-32 h-32 bg-white opacity-10 rounded-full animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-48 h-48 bg-white opacity-10 rounded-full animate-pulse delay-75"></div>
              </div>
            </div>
            
            <div className="relative z-10 text-center text-white p-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to <span className="text-green-300">Transform</span> Your Space?
              </h2>
              <p className="text-xl mb-8 leading-relaxed max-w-3xl mx-auto">
                Contact us today to explore our door designs and find the perfect match for your home or business
              </p>
              <div className="text-center">
                <p className="text-lg text-green-300 font-semibold">
                  Thank you for choosing Design Doors for your architectural needs
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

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
          
          .animate-fade-in-up {
            animation: fade-in-up 1s ease-out forwards;
          }
        `
      }} />
    </div>
  );
};

export default About;
