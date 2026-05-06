import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Door {
  _id: string;
  name: string;
  category: string;
  description: string;
  images: string[];
  features: string[];
  price: number;
  sku: string;
}

const AllWood: React.FC = () => {
  const [woodProducts, setWoodProducts] = useState<Door[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  useEffect(() => {
    // All Wood collection from the complete catalog
    const allWoodCollection = [
      {
        _id: '23',
        name: 'All Wood Entry 01',
        category: 'All Wood',
        description: 'Premium all-wood entry door with traditional craftsmanship',
        images: [],
        features: ['Solid oak construction', 'Hand-carved details', 'Natural finish', 'Superior insulation'],
        price: 1599,
        sku: 'AW-001'
      },
      {
        _id: '24',
        name: 'All Wood Garage 01',
        category: 'All Wood',
        description: 'Luxury all-wood garage door with carriage house design',
        images: [],
        features: ['Solid cedar construction', 'Insulated panels', 'Custom hardware', 'Remote operation'],
        price: 2499,
        sku: 'AW-002'
      },
      {
        _id: '28',
        name: 'Heritage Wood Door 01',
        category: 'All Wood',
        description: 'Traditional wooden door with classic panel design and premium finish',
        images: [],
        features: ['Solid wood', 'Traditional design', 'Premium finish', 'Durable construction'],
        price: 1899,
        sku: 'AW-003'
      },
      {
        _id: '29',
        name: 'Modern Wood Door 01',
        category: 'All Wood',
        description: 'Contemporary wood door with clean lines and minimalist hardware',
        images: [],
        features: ['Natural wood', 'Modern design', 'Eco-friendly', 'Easy maintenance'],
        price: 1399,
        sku: 'AW-004'
      }
    ];

    setWoodProducts(allWoodCollection);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-2xl text-gray-300">Loading wood products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1580214812418-5dbe242655d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Premium Wood Collection" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
            All Wood Collection
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover our exclusive collection of premium wood craftsmanship
          </p>
        </div>
      </section>

      {/* Wood Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {woodProducts.map((product) => (
              <div 
                key={product._id} 
                className="group relative bg-gray-900 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
                onMouseEnter={() => setHoveredProduct(product._id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {/* Product Image */}
                <div className="relative h-80 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                  {product.images && product.images.length > 0 ? (
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <svg className="w-20 h-20 mx-auto mb-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                        </svg>
                        <span className="text-gray-500">Premium Wood Design</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Overlay on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
                    hoveredProduct === product._id ? 'opacity-100' : 'opacity-0'
                  }`} />
                </div>
                
                {/* Content */}
                <div className="p-6 relative">
                  {/* Category Badge */}
                  <div className="absolute -top-4 left-6">
                    <span className="inline-block px-4 py-2 text-xs font-bold text-black bg-amber-500 rounded-full shadow-lg">
                      {product.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-white mt-2">{product.name}</h3>
                  <p className="text-gray-400 mb-4 text-sm line-clamp-2">{product.description}</p>
                  
                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <span key={index} className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Price and SKU */}
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <span className="text-3xl font-bold text-amber-500">${product.price}</span>
                    </div>
                    <span className="text-sm text-gray-500">SKU: {product.sku}</span>
                  </div>
                  
                  {/* View Details Button */}
                  <Link 
                    to={`/door/${product._id}`}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black py-3 rounded-lg font-semibold hover:from-amber-400 hover:to-amber-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/25 block text-center"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Empty State */}
      {woodProducts.length === 0 && (
        <section className="py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-gray-500 text-xl mb-4">No wood products found.</div>
            <p className="text-gray-400">Check back later for new wood designs.</p>
          </div>
        </section>
      )}

      {/* Footer CTA */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Need Help Choosing?</h2>
          <p className="text-gray-300 mb-8">Our experts are here to help you find the perfect wood products for your space.</p>
          <Link 
            to="/contact"
            className="inline-flex items-center bg-amber-500 text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-400 transition duration-300 transform hover:scale-105"
          >
            Contact Our Experts
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AllWood;
