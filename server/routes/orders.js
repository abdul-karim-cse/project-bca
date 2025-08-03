const express = require('express');
const {
  newOrder,
  getSingleOrder,
  myOrders,
  allOrders,
  updateOrder,
  deleteOrder
} = require('../controllers/orderController');

const { protect, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.route('/order/new').post(protect, newOrder);

router.route('/order/:id').get(protect, getSingleOrder);

router.route('/orders/me').get(protect, myOrders);

router
  .route('/admin/orders')
  .get(protect, authorizeRoles('admin'), allOrders);

router
  .route('/admin/order/:id')
  .put(protect, authorizeRoles('admin'), updateOrder)
  .delete(protect, authorizeRoles('admin'), deleteOrder);

module.exports = router; 