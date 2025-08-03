# Smart E-Commerce Setup Guide

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client && npm install && cd ..
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/smart-ecommerce

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30

# Razorpay Configuration (Optional for testing)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret_key

# Email Configuration (Optional for testing)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
FROM_NAME=Smart E-Commerce
FROM_EMAIL=noreply@smartecommerce.com
```

### 3. Database Setup

Make sure MongoDB is running, then seed the database with sample data:

```bash
npm run seed
```

This will create:
- Admin user: `admin@example.com` / `admin123`
- Regular user: `john@example.com` / `password123`
- Sample products in various categories

### 4. Start the Application

#### Development Mode (Both Frontend and Backend)
```bash
npm run dev
```

#### Backend Only
```bash
npm run server
```

#### Frontend Only
```bash
npm run client
```

### 5. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## Features Available

### User Features
- ✅ User registration and login
- ✅ Product browsing with search and filters
- ✅ Shopping cart functionality
- ✅ Responsive design
- ✅ Product categories
- ✅ Featured products

### Admin Features
- ✅ Admin dashboard (placeholder)
- ✅ Product management (placeholder)
- ✅ Order management (placeholder)
- ✅ User management (placeholder)

### Backend Features
- ✅ JWT authentication
- ✅ User management
- ✅ Product CRUD operations
- ✅ Order management
- ✅ Payment integration (Razorpay)
- ✅ Email functionality
- ✅ Security middleware
- ✅ Error handling

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get user profile
- `PUT /api/auth/updatedetails` - Update profile
- `PUT /api/auth/updatepassword` - Update password

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products` - Add product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders/order/new` - Create new order
- `GET /api/orders/order/:id` - Get single order
- `GET /api/orders/orders/me` - Get user orders
- `GET /api/orders/admin/orders` - Get all orders (admin only)

### Payments
- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment

## Project Structure

```
smart-ecommerce-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/            # Configuration files
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   └── index.js          # Main server file
├── package.json
├── env.example           # Environment variables template
└── README.md
```

## Next Steps

### Complete the Application

1. **Product Detail Page**: Implement detailed product view with images, reviews, and add to cart
2. **Checkout Process**: Complete the checkout flow with payment integration
3. **Order Management**: Implement order tracking and management
4. **Admin Dashboard**: Build comprehensive admin interface
5. **User Profile**: Complete user profile management
6. **Reviews & Ratings**: Implement product review system
7. **Image Upload**: Add image upload functionality for products
8. **Email Notifications**: Implement order confirmation emails

### Enhancements

1. **Search & Filtering**: Advanced search with autocomplete
2. **Wishlist**: User wishlist functionality
3. **Coupons & Discounts**: Discount code system
4. **Inventory Management**: Real-time stock tracking
5. **Analytics**: Sales and user analytics
6. **Mobile App**: React Native mobile application
7. **PWA**: Progressive Web App features
8. **Multi-language**: Internationalization support

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file
   - Verify network connectivity

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill existing processes on the port

3. **Module Not Found Errors**
   - Run `npm install` in both root and client directories
   - Clear node_modules and reinstall

4. **CORS Errors**
   - Check CORS configuration in server/index.js
   - Verify frontend proxy settings

### Getting Help

- Check the console for error messages
- Verify all environment variables are set
- Ensure all dependencies are installed
- Check MongoDB connection and permissions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. 