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
  // ========== DOORS COLLECTION (25 items) ==========
  {
    _id: '1',
    name: 'Midnight Obsidian Double Door',
    category: 'Doors',
    description: 'Sleek and minimalist dark double door design with subtle vertical textures and striking brass pull handles. Perfect for contemporary homes.',
    images: ['/images/1.jpeg'],
    features: ['Solid wood construction', 'Modern hardware', 'Easy maintenance', 'Energy efficient'],
    price: 45000,
    sku: 'DR-001'
  },
  {
    _id: '2',
    name: 'Geometric Walnut Pivot Door',
    category: 'Doors',
    description: 'Modern wood door with a symmetrical square grid pattern and artisan-crafted handle, blending natural warmth with luxury.',
    images: ['/images/2.jpeg'],
    features: ['Solid wood construction', 'Modern hardware', 'Easy maintenance', 'Energy efficient'],
    price: 55000,
    sku: 'DR-002'
  },
  {
    _id: '3',
    name: 'Horizon Steel-Accent Door',
    category: 'Doors',
    description: 'Charcoal grey door with horizontal stainless steel accents and a long vertical handle for a modern aesthetic.',
    images: ['/images/3.jpeg'],
    features: ['Solid wood construction', 'Steel accents', 'Modern hardware', 'Weather resistant'],
    price: 35000,
    sku: 'DR-003'
  },
  {
    _id: '4',
    name: 'Lumina Fluted Smart Door',
    category: 'Doors',
    description: 'Architectural fluted design combined with LED-backlit handle, ideal for modern smart homes.',
    images: ['/images/4.jpeg'],
    features: ['LED handle lighting', 'Solid wood construction', 'Smart design', 'Energy efficient'],
    price: 48000,
    sku: 'DR-004'
  },
  {
    _id: '5',
    name: 'Abstract Matrix Entrance Door',
    category: 'Doors',
    description: 'Minimalist door featuring an asymmetrical engraved diagonal matrix pattern with matte finish.',
    images: ['/images/5.jpeg'],
    features: ['Solid wood construction', 'Modern design', 'Scratch resistant', 'Easy maintenance'],
    price: 28000,
    sku: 'DR-005'
  },
  {
    _id: '6',
    name: 'Heritage Mandala Carved Door',
    category: 'Doors',
    description: 'Traditional wooden door with intricate mandala carvings and ornate detailing.',
    images: ['/images/6.jpeg'],
    features: ['Hand-carved wood', 'Traditional design', 'Durable finish', 'Premium craftsmanship'],
    price: 42000,
    sku: 'DR-006'
  },
  {
    _id: '7',
    name: 'Imperial Lattice Double Door',
    category: 'Doors',
    description: 'Classic double doors with quilted lattice patterns and decorative medallions.',
    images: ['/images/7.jpeg'],
    features: ['Solid wood construction', 'Decorative carving', 'Classic hardware', 'Weather resistant'],
    price: 52000,
    sku: 'DR-007'
  },
  {
    _id: '8',
    name: 'Botanical Elegance Double Door',
    category: 'Doors',
    description: 'Double doors featuring vertical floral carvings with vintage-style hardware.',
    images: ['/images/8.jpeg'],
    features: ['Hand-carved floral design', 'Solid wood', 'Vintage hardware', 'Durable finish'],
    price: 46000,
    sku: 'DR-008'
  },
  {
    _id: '9',
    name: 'Regal Leaf Carved Double Door',
    category: 'Doors',
    description: 'Luxury double doors with sweeping botanical carvings and arched panels.',
    images: ['/images/9.jpeg'],
    features: ['Deep carving design', 'Solid wood', 'Classic look', 'High durability'],
    price: 58000,
    sku: 'DR-009'
  },
  {
    _id: '10',
    name: 'Asymmetric Harmony Wood Door',
    category: 'Doors',
    description: 'Modern asymmetric double door combining slatted and geometric panel designs.',
    images: ['/images/10.jpeg'],
    features: ['Modern design', 'Solid wood', 'Unique layout', 'Easy maintenance'],
    price: 38000,
    sku: 'DR-010'
  },
  {
    _id: '11',
    name: 'Eclipse Illuminated Modern Door',
    category: 'Doors',
    description: 'Dark panel door with built-in illuminated sidelights and dual hardware design.',
    images: ['/images/11.jpeg'],
    features: ['LED sidelights', 'Modern hardware', 'Energy efficient', 'Premium finish'],
    price: 62000,
    sku: 'DR-011'
  },
  {
    _id: '12',
    name: 'Lunar Wood-Inlay Double Door',
    category: 'Doors',
    description: 'Double doors with bold circular wood inlay on matte black surface.',
    images: ['/images/12.jpeg'],
    features: ['Wood inlay design', 'Luxury finish', 'Solid construction', 'Custom handles'],
    price: 54000,
    sku: 'DR-012'
  },
  {
    _id: '13',
    name: 'Artisan Silhouette Door',
    category: 'Doors',
    description: 'Modern door featuring a 3D botanical sculpture on a matte surface.',
    images: ['/images/13.jpeg'],
    features: ['3D design', 'Artistic finish', 'Durable material', 'Modern style'],
    price: 40000,
    sku: 'DR-013'
  },
  {
    _id: '14',
    name: 'Concentric Depth Door',
    category: 'Doors',
    description: 'Door with 3D concentric rectangle design paired with frosted sidelight.',
    images: ['/images/14.jpeg'],
    features: ['3D paneling', 'Frosted glass', 'Modern hardware', 'Solid wood'],
    price: 48000,
    sku: 'DR-014'
  },
  {
    _id: '15',
    name: 'Vanguard Gold-Accent Double Door',
    category: 'Doors',
    description: 'Luxury double doors with geometric paneling and gold-tone accents.',
    images: ['/images/15.jpeg'],
    features: ['Gold accents', 'Premium wood', 'Modern design', 'Durable finish'],
    price: 68000,
    sku: 'DR-015'
  },
  {
    _id: '16',
    name: 'Sovereign Ironwork Double Door',
    category: 'Doors',
    description: 'Elegant doors with circular glass and decorative wrought iron detailing.',
    images: ['/images/16.jpeg'],
    features: ['Glass panel', 'Ironwork design', 'Classic style', 'Solid wood'],
    price: 65000,
    sku: 'DR-016'
  },
  {
    _id: '17',
    name: 'Urban Horizontal Panel Door',
    category: 'Doors',
    description: 'Grey door with horizontal panels and clear glass sidelights.',
    images: ['/images/17.jpeg'],
    features: ['Glass sidelights', 'Modern finish', 'Solid wood', 'Weather resistant'],
    price: 32000,
    sku: 'DR-017'
  },
  {
    _id: '18',
    name: 'Nouveau Brass-Detail Double Door',
    category: 'Doors',
    description: 'Classic double doors with brass detailing and decorative glass inserts.',
    images: ['/images/18.jpeg'],
    features: ['Brass accents', 'Decorative glass', 'Traditional design', 'Solid build'],
    price: 70000,
    sku: 'DR-018'
  },
  {
    _id: '19',
    name: 'Obsidian Fluted Pivot Door',
    category: 'Doors',
    description: 'Modern pivot door with fluted texture and minimalist solid panel.',
    images: ['/images/19.jpeg'],
    features: ['Fluted design', 'Pivot system', 'Modern look', 'Durable material'],
    price: 75000,
    sku: 'DR-019'
  },
  {
    _id: '20',
    name: 'Metro Steel-Line Door',
    category: 'Doors',
    description: 'Dark finish door with horizontal steel lines and frosted sidelight.',
    images: ['/images/20.jpeg'],
    features: ['Steel accents', 'Frosted glass', 'Modern design', 'Solid construction'],
    price: 42000,
    sku: 'DR-020'
  },
  {
    _id: '23',
    name: 'All Wood Entry 01',
    category: 'Doors',
    description: 'Premium all-wood entry door with traditional craftsmanship',
    images: ['/images/23.jpeg'],
    features: ['Solid oak construction', 'Hand-carved details', 'Natural finish', 'Superior insulation'],
    price: 35000,
    sku: 'AW-001'
  },
  {
    _id: '24',
    name: 'All Wood Garage 01',
    category: 'Doors',
    description: 'Luxury all-wood garage door with carriage house design',
    images: ['/images/24.jpeg'],
    features: ['Solid cedar construction', 'Insulated panels', 'Custom hardware', 'Remote operation'],
    price: 45000,
    sku: 'AW-002'
  },
  {
    _id: '25',
    name: 'Modern Glass Door',
    category: 'Doors',
    description: 'Contemporary glass door with aluminum frame and minimalist design',
    images: ['/images/25.jpeg'],
    features: ['Tempered glass', 'Aluminum frame', 'Modern hardware', 'Energy efficient'],
    price: 55000,
    sku: 'DR-021'
  },

  // ========== WINDOWS COLLECTION (25 items) ==========
  {
    _id: 'w1',
    name: 'Heritage Geometric Wood Window',
    category: 'Windows',
    description: 'Traditional carved geometric lattice wooden window with polished finish.',
    images: ['/images/w1.jpeg'],
    features: ['Solid wood', 'Geometric lattice', 'Traditional hardware', 'Polished finish'],
    price: 25000,
    sku: 'WN-001'
  },
  {
    _id: 'w2',
    name: 'Contemporary Awning Windows',
    category: 'Windows',
    description: 'Modern top-hinged awning window for ventilation and style.',
    images: ['/images/w2.jpeg'],
    features: ['Top-hinged', 'Slim frame', 'Weather resistant', 'Modern design'],
    price: 18000,
    sku: 'WN-002'
  },
  {
    _id: 'w3',
    name: 'Modern Craftsman Casement Window',
    category: 'Windows',
    description: 'Side-opening wooden casement window with energy efficiency.',
    images: ['/images/w3.jpeg'],
    features: ['Side hinge', 'Wood finish', 'Energy efficient', 'Classic style'],
    price: 22000,
    sku: 'WN-003'
  },
  {
    _id: 'w4',
    name: 'Minimalist White French Window',
    category: 'Windows',
    description: 'Clean white frame double-pane French-style window.',
    images: ['/images/w4.jpeg'],
    features: ['Double glass', 'White frame', 'Minimal design', 'Easy maintenance'],
    price: 20000,
    sku: 'WN-004'
  },
  {
    _id: 'w5',
    name: 'Imperial Arch Triple-Pane Window',
    category: 'Windows',
    description: 'Large arched architectural window with panoramic view.',
    images: ['/images/w5.jpeg'],
    features: ['Arched design', 'Triple pane', 'Solid wood', 'Luxury look'],
    price: 35000,
    sku: 'WN-005'
  },
  {
    _id: 'w6',
    name: 'Royal Cathedral Entry Window',
    category: 'Windows',
    description: 'Gothic-inspired arched mahogany window with privacy glass.',
    images: ['/images/w6.jpeg'],
    features: ['Gothic arch', 'Mahogany frame', 'Privacy glass', 'Premium build'],
    price: 45000,
    sku: 'WN-006'
  },
  {
    _id: 'w7',
    name: 'Artisan Arched Landscape Window',
    category: 'Windows',
    description: 'Tall arched window designed for natural light and views.',
    images: ['/images/w7.jpeg'],
    features: ['Tall design', 'Tempered glass', 'Slim frame', 'Sound insulation'],
    price: 32000,
    sku: 'WN-007'
  },
  {
    _id: 'w8',
    name: 'Zen Interior Window Nook',
    category: 'Windows',
    description: 'Deep-set wooden window nook with seating area.',
    images: ['/images/w8.jpeg'],
    features: ['Built-in seat', 'Wood frame', 'Traditional design', 'Interior style'],
    price: 28000,
    sku: 'WN-008'
  },
  {
    _id: 'w9',
    name: 'Tropical Veranda Window Wall',
    category: 'Windows',
    description: 'Multi-section tropical ventilation window system.',
    images: ['/images/w9.jpeg'],
    features: ['Ventilation system', 'Safety bars', 'Wood finish', 'Durable'],
    price: 38000,
    sku: 'WN-009'
  },
  {
    _id: 'w10',
    name: 'Sleek Integrated Blind Window',
    category: 'Windows',
    description: 'Modern window with built-in blinds and privacy control.',
    images: ['/images/w10.jpeg'],
    features: ['Built-in blinds', 'UV protection', 'Modern frame', 'Minimal design'],
    price: 30000,
    sku: 'WN-010'
  },
  {
    _id: 'w11',
    name: 'Victorian Grand Manor Window',
    category: 'Windows',
    description: 'Luxury carved Victorian-style wooden window.',
    images: ['/images/w11.jpeg'],
    features: ['Ornate carving', 'Premium wood', 'Classic design', 'Elegant finish'],
    price: 44000,
    sku: 'WN-011'
  },
  {
    _id: 'w12',
    name: 'Geometric Art Deco Grill',
    category: 'Windows',
    description: 'Metallic geometric Art Deco style window grill.',
    images: ['/images/w12.jpeg'],
    features: ['Metal grill', 'Geometric design', 'Rust resistant', 'Modern style'],
    price: 15000,
    sku: 'WN-012'
  },
  {
    _id: 'w13',
    name: 'Multi-Pane Craftsman Wall',
    category: 'Windows',
    description: 'Large multi-pane wooden window wall system.',
    images: ['/images/w13.jpeg'],
    features: ['Multi-pane', 'Solid wood', 'Natural finish', 'Large view'],
    price: 52000,
    sku: 'WN-013'
  },
  {
    _id: 'w14',
    name: 'Modern Industrial Security Window',
    category: 'Windows',
    description: 'Modern window with integrated steel security bars.',
    images: ['/images/w14.jpeg'],
    features: ['Security bars', 'Steel + wood', 'Modern design', 'Durable'],
    price: 24000,
    sku: 'WN-014'
  },
  {
    _id: 'w15',
    name: 'Old-World Moorish Shutters',
    category: 'Windows',
    description: 'Antique-style arched wooden shutter window.',
    images: ['/images/w15.jpeg'],
    features: ['Antique finish', 'Arched design', 'Wood shutters', 'Decorative'],
    price: 35000,
    sku: 'WN-015'
  },
  {
    _id: 'w16',
    name: 'Modernist Porthole Pivot Window',
    category: 'Windows',
    description: 'Circular pivot window with modern black frame.',
    images: ['/images/w16.jpeg'],
    features: ['Round design', 'Pivot system', 'Modern look', 'Glass panel'],
    price: 28000,
    sku: 'WN-016'
  },
  {
    _id: 'w17',
    name: 'Japanese-Style Lattice Casement',
    category: 'Windows',
    description: 'Japanese inspired lattice wooden casement window.',
    images: ['/images/w17.jpeg'],
    features: ['Lattice design', 'Wood frame', 'Traditional style', 'Frosted glass'],
    price: 32000,
    sku: 'WN-017'
  },
  {
    _id: 'w18',
    name: 'Mediterranean Garden Arch',
    category: 'Windows',
    description: 'Elegant arched Mediterranean-style garden window.',
    images: ['/images/w18.jpeg'],
    features: ['Arched glass', 'Garden view', 'Wood frame', 'Elegant design'],
    price: 40000,
    sku: 'WN-018'
  },
  {
    _id: 'w19',
    name: 'Baroque Arched Planter Window',
    category: 'Windows',
    description: 'Luxury arched window with built-in planter base.',
    images: ['/images/w19.jpeg'],
    features: ['Planter base', 'Baroque design', 'Stone finish', 'Luxury style'],
    price: 48000,
    sku: 'WN-019'
  },
  {
    _id: 'w20',
    name: 'Classic Tuscan Shutter Window',
    category: 'Windows',
    description: 'Traditional Tuscan wooden shutter window.',
    images: ['/images/w20.jpeg'],
    features: ['Wood shutters', 'Classic design', 'Iron hardware', 'Weather sealed'],
    price: 36000,
    sku: 'WN-020'
  },
  {
    _id: 'w21',
    name: 'Nordic Oak Window Nook',
    category: 'Windows',
    description: 'Modern oak reading nook window with seating.',
    images: ['/images/w21.jpeg'],
    features: ['Oak finish', 'Reading nook', 'LED lighting', 'Modern style'],
    price: 35000,
    sku: 'WN-021'
  },
  {
    _id: 'w22',
    name: 'Traditional Mahogany Security Casement',
    category: 'Windows',
    description: 'Mahogany casement window with security bars.',
    images: ['/images/w22.jpeg'],
    features: ['Security bars', 'Mahogany wood', 'Classic design', 'Durable'],
    price: 42000,
    sku: 'WN-022'
  },
  {
    _id: 'w23',
    name: 'Art Deco Geometric Grill',
    category: 'Windows',
    description: 'Decorative geometric window grill.',
    images: ['/images/w23.jpeg'],
    features: ['Art deco design', 'Metal grill', 'Security', 'Modern style'],
    price: 18000,
    sku: 'WN-023'
  },
  {
    _id: 'w24',
    name: 'Zen Vertical Trio',
    category: 'Windows',
    description: 'Minimalist triple vertical window set.',
    images: ['/images/w24.jpeg'],
    features: ['Triple panel', 'Black frame', 'Privacy glass', 'Modern design'],
    price: 52000,
    sku: 'WN-024'
  },
  {
    _id: 'w25',
    name: 'Bullseye Oculi Window',
    category: 'Windows',
    description: 'Classic circular bullseye architectural window.',
    images: ['/images/w25.jpeg'],
    features: ['Circular design', 'Fixed glass', 'Architectural style', 'Unique look'],
    price: 30000,
    sku: 'WN-025'
  },

  // ========== CUPBOARDS COLLECTION ==========
  {
    _id: 'c1',
    name: 'Modern Oak Corner Cupboard',
    category: 'Cupboards',
    description: 'Elegant oak corner cupboard with soft-close hinges and adjustable shelves.',
    images: ['/images/c1.jpeg'],
    features: ['Solid oak', 'Soft-close hinges', 'Adjustable shelves', 'Space-saving design'],
    price: 55000,
    sku: 'CB-001'
  },
  {
    _id: 'c2',
    name: 'Glass Display Cupboard',
    category: 'Cupboards',
    description: 'Tempered glass doors with interior lighting for elegant display.',
    images: ['/images/c2.jpeg'],
    features: ['Tempered glass', 'LED interior lights', 'Lockable doors', 'Adjustable glass shelves'],
    price: 65000,
    sku: 'CB-002'
  },
  {
    _id: 'c3',
    name: 'Walnut Sliding Cupboard',
    category: 'Cupboards',
    description: 'Space-saving sliding door cupboard in rich walnut finish.',
    images: ['/images/c3.jpeg'],
    features: ['Sliding doors', 'Solid walnut', 'Soft-close mechanism', 'Ample storage'],
    price: 78000,
    sku: 'CB-003'
  },

  // ========== FURNITURE COLLECTION ==========
  {
    _id: 'f1',
    name: 'Mahogany Dining Table',
    category: 'Furniture',
    description: 'Solid mahogany dining table with intricate leg design, seating 8.',
    images: ['/images/f1.jpeg'],
    features: ['Solid mahogany', 'Seats 8', 'Intricate carving', 'Durable finish'],
    price: 95000,
    sku: 'FT-001'
  },
  {
    _id: 'f2',
    name: 'Modern L-Shaped Sofa',
    category: 'Furniture',
    description: 'Comfortable L-shaped sofa with premium fabric and sturdy frame.',
    images: ['/images/f2.jpeg'],
    features: ['Premium fabric', 'Sturdy hardwood frame', 'Removable covers', 'Includes cushions'],
    price: 120000,
    sku: 'FT-002'
  },
  {
    _id: 'f3',
    name: 'Teak Wood Bookshelf',
    category: 'Furniture',
    description: 'Spacious teak wood bookshelf with 5 adjustable shelves.',
    images: ['/images/f3.jpeg'],
    features: ['Solid teak', '5 adjustable shelves', 'Stable design', 'Natural finish'],
    price: 45000,
    sku: 'FT-003'
  },

  // ========== STAIRS COLLECTION ==========
  {
    _id: 's1',
    name: 'Spiral Oak Staircase',
    category: 'Stairs',
    description: 'Elegant spiral staircase in solid oak with wrought iron railings.',
    images: ['/images/s1.jpeg'],
    features: ['Solid oak steps', 'Wrought iron railings', 'Space-saving design', 'Precision engineered'],
    price: 185000,
    sku: 'ST-001'
  },
  {
    _id: 's2',
    name: 'Modern Floating Stairs',
    category: 'Stairs',
    description: 'Cantilevered floating stairs with glass railings and LED lighting.',
    images: ['/images/s2.jpeg'],
    features: ['Cantilevered design', 'Glass railings', 'LED step lighting', 'Modern aesthetic'],
    price: 250000,
    sku: 'ST-002'
  },
  {
    _id: 's3',
    name: 'Traditional Wooden Stairs',
    category: 'Stairs',
    description: 'Classic wooden staircase with turned balusters and handrail.',
    images: ['/images/s3.jpeg'],
    features: ['Solid wood construction', 'Turned balusters', 'Comfortable rise', 'Timeless design'],
    price: 135000,
    sku: 'ST-003'
  },

  // ========== OTHERS COLLECTION ==========
  {
    _id: 'o1',
    name: 'Wooden Gazebo',
    category: 'Others',
    description: 'Beautiful wooden gazebo for garden or backyard with shingle roof.',
    images: ['/images/o1.jpeg'],
    features: ['Pressure-treated wood', 'Shingle roof', 'Decorative railings', 'Easy assembly'],
    price: 95000,
    sku: 'OT-001'
  },
  {
    _id: 'o2',
    name: 'Decorative Room Divider',
    category: 'Others',
    description: 'Elegant wooden room divider with geometric pattern.',
    images: ['/images/o2.jpeg'],
    features: ['Solid wood', 'Geometric pattern', 'Foldable design', 'Sturdy construction'],
    price: 28000,
    sku: 'OT-002'
  },
  {
    _id: 'o3',
    name: 'Outdoor Swing Bench',
    category: 'Others',
    description: 'Comfortable wooden swing bench for patio or garden.',
    images: ['/images/o3.jpeg'],
    features: ['Weather-resistant wood', 'Comfortable seating', 'Sturdy chain', 'Easy installation'],
    price: 42000,
    sku: 'OT-003'
  }
];

export const getProductsByCategory = (category: string) => {
  return allProducts.filter(p => p.category === category);
};

export const getProductById = (id: string) => {
  return allProducts.find(p => p._id === id);
};
