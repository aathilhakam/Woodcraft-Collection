import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Contact: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    setIsLoaded(true);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }, 2000);
  };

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
            Contact <span className="text-green-300">Us</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Get in Touch with Our Door Design Experts
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className={`lg:col-span-1 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className={`rounded-2xl shadow-xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300 sticky top-8`}>
              <h2 className={`text-3xl font-bold mb-8 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Get in <span className="text-green-400">Touch</span>
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
                    title: 'Address',
                    content: 'Maradana<br />Colombo 10, Sri Lanka',
                    color: 'blue'
                  },
                  {
                    icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
                    title: 'Phone',
                    content: '+94 75 6850 512 <br />+94 75 9717 533',
                    color: 'green'
                  },
                  {
                    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
                    title: 'Email',
                    content: 'mailltohakkam@.com<br /',
                    color: 'purple'
                  },
                  {
                    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
                    title: 'Business Hours',
                    content: 'Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 4:00 PM<br />Sunday: Closed',
                    color: 'orange'
                  }
                ].map((contact, index) => (
                  <div key={index} className="group">
                    <div className="flex items-start">
                      <div className={`w-12 h-12 ${isDarkMode ? `bg-${contact.color}-900` : `bg-${contact.color}-100`} rounded-2xl flex items-center justify-center mr-4 flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300`}>
                        <svg className={`w-6 h-6 text-${contact.color}-500`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={contact.icon}></path>
                        </svg>
                      </div>
                      <div>
                        <h3 className={`font-bold text-lg mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-${contact.color}-400 transition-colors duration-300`}>{contact.title}</h3>
                        <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} dangerouslySetInnerHTML={{ __html: contact.content }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className={`font-bold text-lg mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Follow Us</h3>
                <div className="flex space-x-4">
                  {['facebook', 'twitter', 'instagram', 'linkedin'].map((social, index) => (
                    <button key={index} className={`w-10 h-10 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-full flex items-center justify-center hover:bg-green-400 hover:text-white transition-all duration-300 transform hover:scale-110`}>
                      <span className="text-sm font-bold">{social[0].toUpperCase()}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-2 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className={`rounded-2xl shadow-xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
              <h2 className={`text-3xl font-bold mb-8 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Send us a <span className="text-green-400">Message</span>
              </h2>
              
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                      placeholder="Your Phone Number"
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="design">Design Consultation</option>
                      <option value="quote">Request a Quote</option>
                      <option value="support">Customer Support</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-bold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                    placeholder="Tell us more about your needs..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-500 text-white py-4 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                >
                  <span className="relative z-10">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Premium Windows Section */}
        <section className={`mt-16 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className={`rounded-2xl shadow-xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
            <h2 className={`text-3xl font-bold mb-8 text-center ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              Premium <span className="text-green-400">Windows</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
                  title: 'Natural Light',
                  description: 'Maximize natural illumination with carefully designed window layouts',
                  color: 'yellow'
                },
                {
                  icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
                  title: 'Modern Design',
                  description: 'Contemporary styles that enhance your home\'s aesthetic appeal',
                  color: 'blue'
                },
                {
                  icon: 'M20 7l-8-4-4m0 8a8 8 0 1116 0l4 4-4m0 4v6m0 4a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
                  title: 'Premium Quality',
                  description: 'Built with the finest materials for durability and performance',
                  color: 'green'
                },
                {
                  icon: 'M13 16h-1v-4h-6l-4 8-4v6h-8v8h-4l-4-4m0 4a2 2 0 110-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
                  title: 'Energy Efficient',
                  description: 'Advanced designs that reduce energy costs and improve comfort',
                  color: 'purple'
                }
              ].map((feature, index) => (
                <div key={index} className={`group p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} border-2 border-${feature.color}-400 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl`}>
                  <div className={`w-16 h-16 ${isDarkMode ? `bg-${feature.color}-900` : `bg-${feature.color}-100`} rounded-2xl flex items-center justify-center mx-auto mb-4 transform group-hover:rotate-6 transition-transform duration-300`}>
                    <svg className={`w-8 h-8 text-${feature.color}-500`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon}></path>
                    </svg>
                  </div>
                  <h3 className={`text-xl font-bold mb-2 text-center ${isDarkMode ? 'text-white' : 'text-gray-800'} group-hover:text-${feature.color}-400 transition-colors duration-300`}>{feature.title}</h3>
                  <p className={`text-center ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{feature.description}</p>
                </div>
              ))}
            </div>
            
                      </div>
        </section>

        {/* Testimonials Section */}
        <section className={`mt-16 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className={`rounded-2xl shadow-xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
            <h2 className={`text-3xl font-bold mb-8 text-center ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              What Our <span className="text-green-400">Customers Say</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: 'Ravi Perera',
                  location: 'Colombo',
                  rating: 5,
                  comment: 'Excellent craftsmanship and professional service. Our new doors transformed our home completely!',
                  color: 'yellow'
                },
                {
                  name: 'Nimal Fernando',
                  location: 'Kandy',
                  rating: 5,
                  comment: 'Amazing designs and quality materials. The team was very helpful throughout the process.',
                  color: 'blue'
                },
                {
                  name: 'Priya Silva',
                  location: 'Galle',
                  rating: 5,
                  comment: 'Beautiful custom doors that perfectly match our architectural style. Highly recommend!',
                  color: 'green'
                }
              ].map((testimonial, index) => (
                <div key={index} className={`p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} border-2 border-${testimonial.color}-400 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl`}>
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 ${isDarkMode ? `bg-${testimonial.color}-900` : `bg-${testimonial.color}-100`} rounded-full flex items-center justify-center mr-3`}>
                      <span className={`text-${testimonial.color}-500 font-bold text-lg`}>{testimonial.name[0]}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{testimonial.name}</h4>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 01.95.69h1.452a1 1 0 01.95.69L16.463 9.95c.263-.795-.263-1.902-.95-1.902l-1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  
                  <p className={`text-sm italic ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>"{testimonial.comment}"</p>
                </div>
              ))}
            </div>
            
            <div className={`mt-8 text-center p-6 rounded-xl ${isDarkMode ? 'bg-gray-700' : 'bg-green-50'} border-2 border-green-400`}>
              <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Join Our Satisfied Customers</h3>
              <p className={`text-lg mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Experience the quality and service that our customers love
              </p>
              <button className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/30">
                View Our Portfolio
              </button>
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

export default Contact;
