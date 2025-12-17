const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { isSeller } = require('../middleware/roleMiddleware');

// All analytics routes require authentication and seller role
router.use(isAuthenticated, isSeller);

router.get('/analytics', analyticsController.getSellerAnalytics);
router.get('/analytics/product/:productId', analyticsController.getProductPerformance);


module.exports = router;