const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { isSeller } = require('../middleware/roleMiddleware');

// All seller routes require authentication and seller role
router.use(isAuthenticated, isSeller);

// Seller order management
router.get('/orders', orderController.getSellerOrders);
router.put('/orders/:orderId/status', orderController.updateOrderStatus);

module.exports = router;