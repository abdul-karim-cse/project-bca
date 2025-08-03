const Razorpay = require('razorpay');
const crypto = require('crypto');
const ErrorResponse = require('../utils/errorResponse');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// @desc    Create payment order
// @route   POST /api/payments/create-order
// @access  Private
exports.createPaymentOrder = async (req, res, next) => {
  try {
    const { amount, currency = 'INR' } = req.body;

    const options = {
      amount: amount * 100, // Razorpay expects amount in paise
      currency,
      receipt: `receipt_${Date.now()}`,
      payment_capture: 1
    };

    const order = await razorpay.orders.create(options);

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    next(new ErrorResponse('Error creating payment order', 500));
  }
};

// @desc    Verify payment
// @route   POST /api/payments/verify
// @access  Private
exports.verifyPayment = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      res.status(200).json({
        success: true,
        message: 'Payment verified successfully',
        paymentId: razorpay_payment_id
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid signature sent!'
      });
    }
  } catch (error) {
    next(new ErrorResponse('Error verifying payment', 500));
  }
};

// @desc    Get payment details
// @route   GET /api/payments/:paymentId
// @access  Private
exports.getPaymentDetails = async (req, res, next) => {
  try {
    const payment = await razorpay.payments.fetch(req.params.paymentId);

    res.status(200).json({
      success: true,
      payment
    });
  } catch (error) {
    next(new ErrorResponse('Error fetching payment details', 500));
  }
};

// @desc    Refund payment
// @route   POST /api/payments/refund
// @access  Private/Admin
exports.refundPayment = async (req, res, next) => {
  try {
    const { paymentId, amount, reason } = req.body;

    const refund = await razorpay.payments.refund(paymentId, {
      amount: amount * 100, // Convert to paise
      reason: reason || 'Customer requested refund'
    });

    res.status(200).json({
      success: true,
      refund
    });
  } catch (error) {
    next(new ErrorResponse('Error processing refund', 500));
  }
};

// @desc    Get all payments (Admin)
// @route   GET /api/payments
// @access  Private/Admin
exports.getAllPayments = async (req, res, next) => {
  try {
    const payments = await razorpay.payments.all({
      from: req.query.from || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).getTime() / 1000,
      to: req.query.to || Date.now() / 1000,
      count: req.query.count || 10
    });

    res.status(200).json({
      success: true,
      payments
    });
  } catch (error) {
    next(new ErrorResponse('Error fetching payments', 500));
  }
}; 