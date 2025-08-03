# Smart E-Commerce Web Application

A modern, full-stack e-commerce platform built with React, Node.js, and MongoDB. This application provides a complete online shopping experience with secure authentication, product management, shopping cart functionality, payment integration, and an admin dashboard.

## 🚀 Features

### User Features
- **Secure Authentication**: JWT-based login/signup with password recovery
- **Product Browsing**: Browse products by category with search and filters
- **Shopping Cart**: Add/remove items, update quantities, cart preview
- **Order Management**: Complete checkout process with order history
- **Payment Integration**: Secure payments via Razorpay
- **Reviews & Ratings**: Leave feedback and star ratings for products
- **Responsive Design**: Mobile-friendly interface

### Admin Features
- **Dashboard**: Comprehensive admin control panel
- **Product Management**: Add, edit, delete products with image upload
- **Order Management**: View and manage all orders
- **User Management**: Monitor and manage user accounts
- **Inventory Control**: Track product stock and sales

## 🛠️ Technologies Used

### Frontend
- React.js
- HTML5 & CSS3
- Bootstrap 5
- Axios for API calls
- React Router for navigation

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Razorpay for payments
- Nodemailer for email notifications

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Backend Setup
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password
   PORT=5000
   ```
4. Start the server:
   ```bash
   npm run server
   ```

### Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

### Run Both Frontend and Backend
```bash
npm run dev
```

## 📁 Project Structure

```
smart-ecommerce-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   ├── utils/         # Utility functions
│   │   └── styles/        # CSS files
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/            # Configuration files
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   └── uploads/          # File uploads
├── package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Password recovery
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Add product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/all` - Get all orders (admin only)
- `PUT /api/orders/:id` - Update order status (admin only)

### Payments
- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment

## 🎯 Key Features Implementation

### 1. User Authentication Module
- JWT-based authentication
- Password hashing with bcrypt
- Email verification and password recovery

### 2. Product Catalog Module
- Category-based filtering
- Search functionality
- Pagination support
- Image upload and management

### 3. Shopping Cart Module
- Local storage persistence
- Real-time quantity updates
- Cart total calculation

### 4. Order Management Module
- Multi-step checkout process
- Order confirmation emails
- Order tracking and history

### 5. Payment Integration Module
- Razorpay integration
- Payment verification
- Invoice generation

### 6. Admin Dashboard Module
- Product CRUD operations
- Order management
- User analytics
- Sales reports

## 🔒 Security Features

- JWT token authentication
- Password hashing
- Input validation and sanitization
- Rate limiting
- CORS configuration
- Helmet.js for security headers

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Deployment

### Heroku Deployment
1. Create a Heroku account
2. Install Heroku CLI
3. Run the following commands:
   ```bash
   heroku create your-app-name
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

### Environment Variables
Make sure to set all required environment variables in your deployment platform.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Your Name

## 📞 Support

For support and questions, please open an issue in the repository. 