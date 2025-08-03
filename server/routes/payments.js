const express = require('express');
const {
  createPaymentOrder,
  verifyPayment,
  getPaymentDetails,
  refundPayment,
  getAllPayments
} = require('../controllers/paymentController');

const { protect, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.route('/create-order')
  .post(protect, createPaymentOrder);

router.route('/verify')
  .post(protect, verifyPayment);

router.route('/:paymentId')
  .get(protect, getPaymentDetails);

router.route('/refund')
  .post(protect, authorizeRoles('admin'), refundPayment);

router.route('/')
  .get(protect, authorizeRoles('admin'), getAllPayments);

module.exports = router; 