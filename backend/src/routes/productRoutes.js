const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { isAuthenticated } = require('../middleware/authMiddleware');
const { isSeller } = require('../middleware/roleMiddleware');
const { verifyProductOwnership } = require('../middleware/sellerOwnership');

// Public routes
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Seller routes (protected)
router.get('/seller/my-products', isAuthenticated, isSeller, productController.getSellerProducts);
router.post('/', isAuthenticated, isSeller, productController.createProduct);
router.put('/:id', isAuthenticated, isSeller, verifyProductOwnership, productController.updateProduct);
router.delete('/:id', isAuthenticated, isSeller, verifyProductOwnership, productController.deleteProduct);

module.exports = router;