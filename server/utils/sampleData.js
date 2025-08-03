const User = require('../models/User');
const Product = require('../models/Product');

const sampleData = {
  users: [
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
      phone: '+1234567890'
    },
    {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'user',
      phone: '+1234567891'
    }
  ],
  products: [
    {
      name: 'Wireless Bluetooth Headphones',
      description: 'High-quality wireless headphones with noise cancellation and long battery life.',
      price: 99.99,
      originalPrice: 129.99,
      discount: 23,
      category: 'Electronics',
      subCategory: 'Audio',
      brand: 'TechSound',
      stock: 50,
      mainImage: {
        public_id: 'sample_headphones',
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
      },
      images: [
        {
          public_id: 'sample_headphones_1',
          url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
        }
      ],
      ratings: 4.5,
      numOfReviews: 128,
      isFeatured: true,
      tags: ['wireless', 'bluetooth', 'noise-cancelling'],
      specifications: {
        'Battery Life': '20 hours',
        'Connectivity': 'Bluetooth 5.0',
        'Weight': '250g'
      }
    },
    {
      name: 'Smart Fitness Watch',
      description: 'Advanced fitness tracking watch with heart rate monitor and GPS.',
      price: 199.99,
      originalPrice: 249.99,
      discount: 20,
      category: 'Electronics',
      subCategory: 'Wearables',
      brand: 'FitTech',
      stock: 30,
      mainImage: {
        public_id: 'sample_watch',
        url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
      },
      images: [
        {
          public_id: 'sample_watch_1',
          url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
        }
      ],
      ratings: 4.3,
      numOfReviews: 89,
      isFeatured: true,
      tags: ['fitness', 'smartwatch', 'health'],
      specifications: {
        'Display': '1.4 inch AMOLED',
        'Battery Life': '7 days',
        'Water Resistance': '5ATM'
      }
    },
    {
      name: 'Organic Cotton T-Shirt',
      description: 'Comfortable and eco-friendly cotton t-shirt available in multiple colors.',
      price: 24.99,
      originalPrice: 29.99,
      discount: 17,
      category: 'Clothing',
      subCategory: 'T-Shirts',
      brand: 'EcoWear',
      stock: 100,
      mainImage: {
        public_id: 'sample_tshirt',
        url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
      },
      images: [
        {
          public_id: 'sample_tshirt_1',
          url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
        }
      ],
      ratings: 4.7,
      numOfReviews: 256,
      isFeatured: false,
      tags: ['organic', 'cotton', 'sustainable'],
      specifications: {
        'Material': '100% Organic Cotton',
        'Fit': 'Regular',
        'Care': 'Machine washable'
      }
    },
    {
      name: 'Modern Coffee Table',
      description: 'Elegant wooden coffee table perfect for modern living rooms.',
      price: 299.99,
      originalPrice: 399.99,
      discount: 25,
      category: 'Home & Garden',
      subCategory: 'Furniture',
      brand: 'HomeStyle',
      stock: 15,
      mainImage: {
        public_id: 'sample_table',
        url: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=500'
      },
      images: [
        {
          public_id: 'sample_table_1',
          url: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=500'
        }
      ],
      ratings: 4.6,
      numOfReviews: 67,
      isFeatured: true,
      tags: ['furniture', 'wooden', 'modern'],
      specifications: {
        'Material': 'Solid Oak Wood',
        'Dimensions': '120cm x 60cm x 45cm',
        'Weight': '25kg'
      }
    },
    {
      name: 'Professional Camera Lens',
      description: 'High-quality 50mm prime lens for professional photography.',
      price: 599.99,
      originalPrice: 699.99,
      discount: 14,
      category: 'Electronics',
      subCategory: 'Photography',
      brand: 'PhotoPro',
      stock: 20,
      mainImage: {
        public_id: 'sample_lens',
        url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500'
      },
      images: [
        {
          public_id: 'sample_lens_1',
          url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500'
        }
      ],
      ratings: 4.8,
      numOfReviews: 45,
      isFeatured: false,
      tags: ['camera', 'lens', 'professional'],
      specifications: {
        'Focal Length': '50mm',
        'Aperture': 'f/1.8',
        'Mount': 'Canon EF'
      }
    },
    {
      name: 'Yoga Mat Premium',
      description: 'Non-slip yoga mat made from eco-friendly materials.',
      price: 49.99,
      originalPrice: 59.99,
      discount: 17,
      category: 'Sports',
      subCategory: 'Yoga',
      brand: 'YogaLife',
      stock: 75,
      mainImage: {
        public_id: 'sample_yoga',
        url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500'
      },
      images: [
        {
          public_id: 'sample_yoga_1',
          url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500'
        }
      ],
      ratings: 4.4,
      numOfReviews: 189,
      isFeatured: false,
      tags: ['yoga', 'fitness', 'eco-friendly'],
      specifications: {
        'Material': 'Natural Rubber',
        'Thickness': '6mm',
        'Size': '183cm x 61cm'
      }
    }
  ]
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create users
    const createdUsers = await User.create(sampleData.users);
    console.log('Users created:', createdUsers.length);

    // Create products with seller reference
    const productsWithSeller = sampleData.products.map(product => ({
      ...product,
      seller: createdUsers[0]._id // Admin user as seller
    }));

    const createdProducts = await Product.create(productsWithSeller);
    console.log('Products created:', createdProducts.length);

    console.log('Sample data seeded successfully!');
    console.log('Admin credentials: admin@example.com / admin123');
    console.log('User credentials: john@example.com / password123');

  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

module.exports = { seedData, sampleData }; 