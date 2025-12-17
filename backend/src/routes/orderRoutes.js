const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { isCustomer } = require('../middleware/roleMiddleware');

// All order routes require authentication and customer role
router.use(isAuthenticated, isCustomer);

router.post('/', orderController.placeOrder);
router.get('/', orderController.getOrderHistory);
router.get('/:id', orderController.getOrderById);
router.put('/:orderId/cancel-item', orderController.cancelOrderItem);
router.put('/:orderId/cancel', orderController.cancelOrder);

module.exports = router;