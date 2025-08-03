const express = require('express');
const {
  getProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getProductReviews,
  deleteReview,
  getFeaturedProducts,
  getProductsByCategory
} = require('../controllers/productController');

const { protect, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(protect, authorizeRoles('admin'), createProduct);

router.route('/featured')
  .get(getFeaturedProducts);

router.route('/category/:category')
  .get(getProductsByCategory);

router.route('/:id')
  .get(getSingleProduct)
  .put(protect, authorizeRoles('admin'), updateProduct)
  .delete(protect, authorizeRoles('admin'), deleteProduct);

router.route('/review')
  .put(protect, createProductReview);

router.route('/reviews')
  .get(getProductReviews)
  .delete(protect, deleteReview);

module.exports = router; 