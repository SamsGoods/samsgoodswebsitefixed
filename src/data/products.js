// Product data based on the CSV file
export const products = [
  {
    id: 'SAMO_001',
    name: "Trump's Wall of Fame",
    category: 'clothing',
    type: 'T-Shirt',
    price: 25.00,
    description: "Show your support with this bold political statement tee featuring Trump's Wall of Fame design.",
    image: '/placeholder-tshirt.jpg',
    images: ['/placeholder-tshirt.jpg', '/placeholder-tshirt-back.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Black', 'White', 'Navy'],
    inStock: true,
    featured: true
  },
  {
    id: 'SAMO_002',
    name: "You're Fired...Up!!! Tee",
    category: 'clothing',
    type: 'T-Shirt',
    price: 25.00,
    description: "Get fired up with this energetic political tee design.",
    image: '/placeholder-tshirt.jpg',
    images: ['/placeholder-tshirt.jpg', '/placeholder-tshirt-back.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Black', 'White', 'Red'],
    inStock: true,
    featured: false
  },
  {
    id: 'SAMO_003',
    name: "Trumpkin Spice Tee",
    category: 'clothing',
    type: 'T-Shirt',
    price: 25.00,
    description: "Seasonal political humor meets fashion in this creative design.",
    image: '/placeholder-tshirt.jpg',
    images: ['/placeholder-tshirt.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Orange', 'Black', 'White'],
    inStock: true,
    featured: false
  },
  {
    id: 'SAMO_004',
    name: "Trumpasaurus Rex",
    category: 'clothing',
    type: 'T-Shirt',
    price: 25.00,
    description: "Prehistoric politics meets modern fashion in this unique design.",
    image: '/placeholder-tshirt.jpg',
    images: ['/placeholder-tshirt.jpg', '/placeholder-tshirt-back.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Green', 'Black', 'Gray'],
    inStock: true,
    featured: true
  },
  {
    id: 'SAMO_005',
    name: "Trump Original Gangster Mugshot Hoodie",
    category: 'clothing',
    type: 'Hoodie',
    price: 45.00,
    description: "Bold statement hoodie featuring the iconic mugshot design.",
    image: '/placeholder-hoodie.jpg',
    images: ['/placeholder-hoodie.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Black', 'Gray', 'Navy'],
    inStock: true,
    featured: true
  },
  {
    id: 'SAMO_006',
    name: "Trump Original Gangster Mugshot Mug",
    category: 'accessories',
    type: 'Mug',
    price: 15.00,
    description: "Start your day with a statement - ceramic mug with iconic design.",
    image: '/placeholder-mug.jpg',
    images: ['/placeholder-mug.jpg'],
    sizes: ['11oz', '15oz'],
    colors: ['White', 'Black'],
    inStock: true,
    featured: false
  },
  {
    id: 'SAMO_007',
    name: "Trump Rap Game Boss Mug",
    category: 'accessories',
    type: 'Mug',
    price: 15.00,
    description: "Show who's boss with this bold ceramic mug design.",
    image: '/placeholder-mug.jpg',
    images: ['/placeholder-mug.jpg'],
    sizes: ['11oz', '15oz'],
    colors: ['White', 'Black'],
    inStock: true,
    featured: false
  },
  {
    id: 'SAMO_008',
    name: "ENONO Classic Hoodie",
    category: 'clothing',
    type: 'Hoodie',
    price: 45.00,
    description: "Classic ENONO design hoodie for the ultimate comfort and style.",
    image: '/placeholder-hoodie.jpg',
    images: ['/placeholder-hoodie.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['Black', 'Gray', 'Navy'],
    inStock: true,
    featured: true
  },
  {
    id: 'SAMO_009',
    name: "White Tee",
    category: 'clothing',
    type: 'T-Shirt',
    price: 20.00,
    description: "Classic white tee - perfect for custom designs or everyday wear.",
    image: '/placeholder-tshirt.jpg',
    images: ['/placeholder-tshirt.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['White'],
    inStock: true,
    featured: false
  },
  {
    id: 'SAMO_010',
    name: "White Hoodie",
    category: 'clothing',
    type: 'Hoodie',
    price: 40.00,
    description: "Classic white hoodie - perfect for custom designs or everyday comfort.",
    image: '/placeholder-hoodie.jpg',
    images: ['/placeholder-hoodie.jpg'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['White'],
    inStock: true,
    featured: false
  }
];

export default products;



// Helper functions
export const getProductById = (id) => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.featured);
};

