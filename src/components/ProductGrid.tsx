import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

interface ProductGridProps {
  category?: string;
  title?: string;
  subtitle?: string;
  showHero?: boolean;
  limit?: number;
  products?: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({
  category,
  title,
  subtitle,
  showHero = true,
  limit,
  products: externalProducts,
}) => {
  const { isDarkMode } = useTheme();

  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // =========================
  // FULL PRODUCT DATASET (NO DOORS / NO WINDOWS)
  // =========================
  const allProducts: Product[] = [
    // ========== CUPBOARDS ==========
    {
      _id: 'c1',
      name: 'Oak Corner Cupboard',
      category: 'Cupboards',
      description: 'Space-saving oak cupboard with soft-close doors.',
      images: ['/images/c1.jpeg'],
      features: ['Solid oak', 'Soft close', 'Storage optimized'],
      price: 55000,
      sku: 'CB-001',
    },

    // ========== FURNITURE ==========
    {
      _id: 'f1',
      name: 'Mahogany Dining Table',
      category: 'Furniture',
      description: 'Large dining table seating 8 people.',
      images: ['/images/f1.jpeg'],
      features: ['Solid wood', '8 seater', 'Premium finish'],
      price: 95000,
      sku: 'FT-001',
    },

    // ========== STAIRS ==========
    {
      _id: 's1',
      name: 'Spiral Oak Staircase',
      category: 'Stairs',
      description: 'Elegant spiral wooden staircase.',
      images: ['/images/s1.jpeg'],
      features: ['Space saving', 'Solid oak', 'Iron railing'],
      price: 185000,
      sku: 'ST-001',
    },

    // ========== OTHERS ==========
    {
      _id: 'o1',
      name: 'Wooden Gazebo',
      category: 'Others',
      description: 'Outdoor garden wooden gazebo.',
      images: ['/images/o1.jpeg'],
      features: ['Weather resistant', 'Garden use', 'Strong structure'],
      price: 95000,
      sku: 'OT-001',
    },
  ];

  // =========================
  // LOAD DATA
  // =========================
  useEffect(() => {
    if (externalProducts?.length) {
      let filtered = category
        ? externalProducts.filter((p) => p.category === category)
        : externalProducts;

      if (limit) filtered = filtered.slice(0, limit);

      setProducts(filtered);
      setFilteredProducts(filtered);
      setLoading(false);
      return;
    }

    let filtered = category
      ? allProducts.filter((p) => p.category === category)
      : allProducts;

    if (limit) filtered = filtered.slice(0, limit);

    setProducts(filtered);
    setFilteredProducts(filtered);
    setLoading(false);
  }, [category, limit, externalProducts]);

  // =========================
  // SEARCH FILTER
  // =========================
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredProducts(products);
      return;
    }

    const term = searchTerm.toLowerCase();

    const result = products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.features.join(' ').toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term) ||
        p.price.toString().includes(term)
    );

    setFilteredProducts(result);
  }, [searchTerm, products]);

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin h-10 w-10 border-4 border-green-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className={isDarkMode ? 'bg-gray-900 min-h-screen' : 'bg-gray-50 min-h-screen'}>
      {/* HERO */}
      {showHero && (
        <div className="bg-gradient-to-r from-green-600 to-green-800 text-white text-center py-16">
          <h1 className="text-4xl font-bold">
            {title || `${category || 'Products'} Collection`}
          </h1>
          <p className="mt-2 text-lg">
            {subtitle || 'Explore premium designs'}
          </p>
        </div>
      )}

      {/* SEARCH */}
      <div className="max-w-6xl mx-auto p-6">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products..."
          className="w-full p-3 border rounded-lg"
        />
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
        {filteredProducts.map((p) => (
          <div
            key={p._id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-xl transition"
          >
            <img
              src={p.images[0]}
              alt={p.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="font-bold text-lg">{p.name}</h2>
              <p className="text-sm opacity-70">
                {p.description.slice(0, 80)}...
              </p>

              <div className="flex justify-between items-center mt-3">
                <span className="text-green-500 font-bold">
                  LKR {p.price.toLocaleString()}
                </span>

                <Link
                  to={`/product/${p._id}`}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  View
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 py-10">No products found</p>
      )}
    </div>
  );
};

export default ProductGrid;