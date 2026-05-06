import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

interface Product {
  _id: string;
  name: string;
  category: string;
  description: string;
  images: string[];
  features: string[];
  price: number;
  sku: string;
}

const Designs: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') ?? undefined;
  const [hoveredDoor, setHoveredDoor] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // ===== CAROUSEL DATA =====
  // Randomly select 5 doors and 5 windows for carousel
  const allDoors: Product[] = [
    { _id: '1', name: 'Midnight Obsidian Double Door', category: 'Doors', description: 'Sleek and minimalist dark double door design', images: ['/images/1.jpeg'], features: ['Solid wood', 'Modern hardware'], price: 45000, sku: 'DR-001' },
    { _id: '2', name: 'Geometric Walnut Pivot Door', category: 'Doors', description: 'Modern wood door with symmetrical square grid', images: ['/images/2.jpeg'], features: ['Solid wood', 'Modern hardware'], price: 55000, sku: 'DR-002' },
    { _id: '3', name: 'Horizon Steel-Accent Door', category: 'Doors', description: 'Charcoal grey door with steel accents', images: ['/images/3.jpeg'], features: ['Steel accents', 'Modern hardware'], price: 35000, sku: 'DR-003' },
    { _id: '4', name: 'Lumina Fluted Smart Door', category: 'Doors', description: 'Architectural fluted design with LED handle', images: ['/images/4.jpeg'], features: ['LED lighting', 'Smart design'], price: 48000, sku: 'DR-004' },
    { _id: '5', name: 'Abstract Matrix Entrance Door', category: 'Doors', description: 'Minimalist door with diagonal matrix pattern', images: ['/images/5.jpeg'], features: ['Modern design', 'Scratch resistant'], price: 28000, sku: 'DR-005' },
    { _id: '6', name: 'Heritage Mandala Carved Door', category: 'Doors', description: 'Traditional wooden door with mandala carvings', images: ['/images/6.jpeg'], features: ['Hand-carved', 'Traditional'], price: 42000, sku: 'DR-006' },
    { _id: '7', name: 'Imperial Lattice Double Door', category: 'Doors', description: 'Classic double doors with quilted lattice', images: ['/images/7.jpeg'], features: ['Decorative carving', 'Classic'], price: 52000, sku: 'DR-007' },
    { _id: '8', name: 'Botanical Elegance Double Door', category: 'Doors', description: 'Double doors with vertical floral carvings', images: ['/images/8.jpeg'], features: ['Floral design', 'Vintage'], price: 46000, sku: 'DR-008' },
    { _id: '9', name: 'Regal Leaf Carved Double Door', category: 'Doors', description: 'Luxury double doors with botanical carvings', images: ['/images/9.jpeg'], features: ['Deep carving', 'Classic'], price: 58000, sku: 'DR-009' },
    { _id: '10', name: 'Asymmetric Harmony Wood Door', category: 'Doors', description: 'Modern asymmetric double door design', images: ['/images/10.jpeg'], features: ['Modern design', 'Unique'], price: 38000, sku: 'DR-010' },
  ];

  const allWindows: Product[] = [
    { _id: 'w1', name: 'Heritage Geometric Wood Window', category: 'Windows', description: 'Traditional carved geometric lattice window', images: ['/images/w1.jpeg'], features: ['Solid wood', 'Geometric'], price: 25000, sku: 'WN-001' },
    { _id: 'w2', name: 'Contemporary Awning Windows', category: 'Windows', description: 'Modern top-hinged awning window', images: ['/images/w2.jpeg'], features: ['Top-hinged', 'Modern'], price: 18000, sku: 'WN-002' },
    { _id: 'w3', name: 'Modern Craftsman Casement Window', category: 'Windows', description: 'Side-opening wooden casement window', images: ['/images/w3.jpeg'], features: ['Side hinge', 'Energy efficient'], price: 22000, sku: 'WN-003' },
    { _id: 'w4', name: 'Minimalist White French Window', category: 'Windows', description: 'Clean white frame double-pane window', images: ['/images/w4.jpeg'], features: ['Double glass', 'Minimal'], price: 20000, sku: 'WN-004' },
    { _id: 'w5', name: 'Imperial Arch Triple-Pane Window', category: 'Windows', description: 'Large arched architectural window', images: ['/images/w5.jpeg'], features: ['Arched design', 'Luxury'], price: 35000, sku: 'WN-005' },
    { _id: 'w6', name: 'Royal Cathedral Entry Window', category: 'Windows', description: 'Gothic-inspired arched mahogany window', images: ['/images/w6.jpeg'], features: ['Gothic arch', 'Premium'], price: 45000, sku: 'WN-006' },
    { _id: 'w7', name: 'Artisan Arched Landscape Window', category: 'Windows', description: 'Tall arched window for natural light', images: ['/images/w7.jpeg'], features: ['Tall design', 'Sound insulation'], price: 32000, sku: 'WN-007' },
    { _id: 'w8', name: 'Zen Interior Window Nook', category: 'Windows', description: 'Deep-set wooden window with seating', images: ['/images/w8.jpeg'], features: ['Built-in seat', 'Traditional'], price: 28000, sku: 'WN-008' },
    { _id: 'w9', name: 'Tropical Veranda Window Wall', category: 'Windows', description: 'Multi-section tropical ventilation system', images: ['/images/w9.jpeg'], features: ['Ventilation', 'Durable'], price: 38000, sku: 'WN-009' },
    { _id: 'w10', name: 'Sleek Integrated Blind Window', category: 'Windows', description: 'Modern window with built-in blinds', images: ['/images/w10.jpeg'], features: ['Built-in blinds', 'UV protection'], price: 30000, sku: 'WN-010' },
  ];

  // Randomly select 5 doors and 5 windows for carousel
  const getRandomItems = (items: Product[], count: number) => {
    const shuffled = [...items].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const carouselDoors = getRandomItems(allDoors, 5);
  const carouselWindows = getRandomItems(allWindows, 5);
  const carouselImages = [...carouselDoors, ...carouselWindows];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % carouselImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setSelectedImageIndex(0);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  // carousel
  useEffect(() => {
    const interval = setInterval(nextImage, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // ===== INIT + FILTER =====
  useEffect(() => {
    let combined = [...allDoors, ...allWindows];

    if (category) {
      combined = combined.filter(item => item.category === category);
    }

    setProducts(combined);
    setFilteredProducts(combined);
    setLoading(false);
  }, [category]);

  // ===== SEARCH =====
  useEffect(() => {
    let data = [...products];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      data = data.filter(item =>
        item.name.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.features.some(f => f.toLowerCase().includes(term)) ||
        item.sku.toLowerCase().includes(term) ||
        item.price.toString().includes(term)
      );
    }

    setFilteredProducts(data);
  }, [searchTerm, products]);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDarkMode 
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
          : 'bg-gradient-to-br from-green-900 via-green-800 to-emerald-900'
      }`}>
        <div className="text-center">
          <div className={`w-20 h-20 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4 ${
            isDarkMode ? 'border-green-400' : 'border-green-300'
          }`}></div>
          <div className={`text-xl font-medium ${
            isDarkMode ? 'text-green-300' : 'text-green-200'
          }`}>Discovering Designs...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50'
    }`}>
      {/* Hero Section with Full-Width Animation */}
      <div className="relative h-[28rem] overflow-hidden">
        {/* Full-Width Image Animation Background */}
        <div className={`absolute inset-0 ${
          isDarkMode 
            ? 'bg-gradient-to-br from-gray-800 to-gray-700' 
            : 'bg-gradient-to-br from-green-100 to-emerald-100'
        }`}>
          <div className="absolute inset-0 flex items-center justify-center">
            {carouselImages.map((item, index) => (
              <img
                key={item._id}
                src={item.images[0]}
                alt={item.name}
                className={`absolute w-full h-full object-cover transition-all duration-1000 ${
                  currentImage === index ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                }`}
              />
            ))}
          </div>
          
          {/* Progress Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {carouselImages.map((item, index) => (
              <button
                key={item._id}
                onClick={() => setCurrentImage(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentImage === index 
                    ? 'bg-green-600 w-8' 
                    : 'bg-white/60 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
        
        {/* Text Content Overlay */}
        <div className="relative z-10 h-full flex items-center justify-center">
          {/* Semi-transparent background for text contrast */}
          <div className={`absolute inset-0 ${
            isDarkMode 
              ? 'bg-black/60 backdrop-blur-sm' 
              : 'bg-black/40 backdrop-blur-sm'
          }`}></div>
          
          <div className="relative w-full max-w-6xl px-6 text-center">
            {/* Title */}
            <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-12 text-center ${
              isDarkMode 
                ? 'text-white drop-shadow-2xl' 
                : 'text-white drop-shadow-2xl'
            }`}>
              <div className="block text-center">Design</div>
              <div className="block text-center">Excellence</div>
            </h1>
            
            {/* Description */}
            <p className={`text-lg sm:text-xl md:text-2xl mb-12 leading-relaxed max-w-4xl mx-auto text-center font-medium ${
              isDarkMode 
                ? 'text-gray-100 drop-shadow-lg' 
                : 'text-gray-100 drop-shadow-lg'
            }`}>
              Transform your space with our curated collection of premium doors and windows. 
              Where craftsmanship meets innovation.
            </p>
            
            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6">
                <div className={`text-2xl sm:text-3xl font-bold text-center mb-2 ${
                  isDarkMode ? 'text-green-400 drop-shadow-lg' : 'text-green-300 drop-shadow-lg'
                }`}>50+</div>
                <div className={`text-sm text-center font-medium ${
                  isDarkMode ? 'text-gray-200' : 'text-gray-100'
                }`}>Premium Designs</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6">
                <div className={`text-2xl sm:text-3xl font-bold text-center mb-2 ${
                  isDarkMode ? 'text-emerald-400 drop-shadow-lg' : 'text-emerald-300 drop-shadow-lg'
                }`}>6</div>
                <div className={`text-sm text-center font-medium ${
                  isDarkMode ? 'text-gray-200' : 'text-gray-100'
                }`}>Categories</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6">
                <div className={`text-2xl sm:text-3xl font-bold text-center mb-2 ${
                  isDarkMode ? 'text-teal-400 drop-shadow-lg' : 'text-teal-300 drop-shadow-lg'
                }`}>100%</div>
                <div className={`text-sm text-center font-medium ${
                  isDarkMode ? 'text-gray-200' : 'text-gray-100'
                }`}>Handcrafted</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section with Modern Design */}
      <div className={`sticky top-0 z-20 backdrop-blur-lg border-b shadow-sm transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-gray-900/80 border-gray-700' 
          : 'bg-white/80 border-green-100'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Category Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-sm font-medium mr-2 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>Filter by:</span>
              <Link
                to="/designs"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  !category
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                    : isDarkMode 
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Items
              </Link>
              <Link
                to="/designs?category=Doors"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  category === 'Doors'
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                    : isDarkMode 
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                🚪 Doors
              </Link>
              <Link
                to="/designs?category=Windows"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  category === 'Windows'
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                    : isDarkMode 
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                🪟 Windows
              </Link>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <input
                type="text"
                placeholder="Search designs, features, or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full px-4 py-3 pl-12 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' 
                    : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500'
                }`}
              />
              <svg className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-400'
              }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className={`absolute right-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                    isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              )}
            </div>
          </div>
          
          {searchTerm && (
            <div className={`mt-3 text-sm ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Found <span className={`font-semibold ${
                isDarkMode ? 'text-green-400' : 'text-green-600'
              }`}>{filteredProducts.length}</span> results for "{searchTerm}"
            </div>
          )}
        </div>
      </div>

      {/* Products Grid with Card Design */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className={`text-4xl font-bold mb-4 bg-gradient-to-r bg-clip-text text-transparent ${
            isDarkMode 
              ? 'from-green-400 to-emerald-400' 
              : 'from-green-900 to-emerald-900'
          }`}>
            Our Collection
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${
            isDarkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Discover our handcrafted designs that blend traditional craftsmanship with modern innovation
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(item => (
            <div
              key={item._id}
              className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}
              onMouseEnter={() => setHoveredDoor(item._id)}
              onMouseLeave={() => setHoveredDoor(null)}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    hoveredDoor === item._id ? 'scale-110' : 'scale-100'
                  }`}
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap gap-2">
                      {item.features.slice(0, 2).map((feature, index) => (
                        <span key={index} className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs px-2 py-1 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.category === 'Doors' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-emerald-600 text-white'
                  }`}>
                    {item.category}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${
                  isDarkMode 
                    ? 'text-white group-hover:text-green-400' 
                    : 'text-gray-900 group-hover:text-green-600'
                }`}>
                  {item.name}
                </h3>
                
                <p className={`text-sm mb-4 line-clamp-2 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className={`text-sm ${
                      isDarkMode ? 'text-gray-500' : 'text-gray-500'
                    }`}>Starting from</div>
                    <div className={`text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent ${
                      isDarkMode 
                        ? 'from-green-400 to-emerald-400' 
                        : 'from-green-600 to-emerald-600'
                    }`}>
                      LKR {item.price.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xs ${
                      isDarkMode ? 'text-gray-500' : 'text-gray-500'
                    }`}>SKU</div>
                    <div className={`text-sm font-mono ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-700'
                    }`}>{item.sku}</div>
                  </div>
                </div>
                
                <button
                  onClick={() => openModal(item)}
                  className="block w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${
              isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
            }`}>
              <svg className={`w-12 h-12 ${
                isDarkMode ? 'text-gray-500' : 'text-gray-400'
              }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 className={`text-2xl font-semibold mb-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>No designs found</h3>
            <p className={
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }>Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>

      {/* Product Details Modal - White & Green Design */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          ></div>
          
          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl transform transition-all duration-300 scale-100">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 z-20 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors duration-200"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            
            <div className="grid md:grid-cols-2 h-full">
              {/* Left Side - Product Image */}
              <div className="relative bg-gray-50">
                <div className="relative h-80 md:h-full">
                  <img 
                    src={selectedProduct.images[0]} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      selectedProduct.category === 'Doors' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-emerald-600 text-white'
                    }`}>
                      {selectedProduct.category}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Right Side - Product Details */}
              <div className="flex flex-col h-full overflow-y-auto">
                <div className="p-6">
                  {/* Product Title */}
                  <h1 className="text-2xl font-bold text-gray-900 mb-4">{selectedProduct.name}</h1>
                  
                  {/* Price */}
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-3xl font-bold text-green-600">LKR {selectedProduct.price.toLocaleString()}</span>
                    <span className="text-gray-500 text-sm">SKU: {selectedProduct.sku}</span>
                  </div>
                  
                  {/* Description */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{selectedProduct.description}</p>
                  </div>
                  
                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                    <div className="space-y-2">
                      {selectedProduct.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Specifications */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h3>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Material</span>
                        <span className="font-medium text-gray-900">Premium Wood</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Warranty</span>
                        <span className="font-medium text-gray-900">5 Years</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Installation</span>
                        <span className="font-medium text-gray-900">Professional</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Delivery</span>
                        <span className="font-medium text-gray-900">2-3 Weeks</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="p-6 border-t border-gray-200 bg-gray-50">
                  <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 mb-3">
                    Get Quote
                  </button>
                  <button className="w-full border-2 border-green-600 text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors duration-200">
                    Contact Us
                  </button>
                  <div className="mt-4 text-center text-sm text-gray-500">
                    📞 +94 777 123 456
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Designs;