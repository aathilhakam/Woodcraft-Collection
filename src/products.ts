// data/products.ts
export interface Product {
  _id: string;
  name: string;
  category: string;
  description: string;
  images: string[];
  features: string[];
  price: number;
  sku: string;
}

export const allProducts: Product[] = [
  // All your door, window, cupboard, furniture, stairs, others products here
  // ... (same data from Designs.tsx)
];

export const getProductsByCategory = (category: string) => {
  return allProducts.filter(p => p.category === category);
};

export const getProductById = (id: string) => {
  return allProducts.find(p => p._id === id);
};