// pages/Doors.tsx
import React from 'react';
import ProductGrid from '../components/ProductGrid';
import { useTheme } from '../contexts/ThemeContext';

const Doors: React.FC = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 to-gray-100'
    }`}>
      <ProductGrid 
        category="Doors" 
        title="Premium Doors Collection"
        subtitle="Discover our handcrafted doors for every style"
      />
    </div>
  );
};

export default Doors;