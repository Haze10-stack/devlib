const Product = require('../models/Product');

const verifyProductOwnership = async (req, res, next) => {
  try {
    const productId = req.params.id;
    const sellerId = req.session.userId;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.sellerID.toString() !== sellerId) {
      return res.status(403).json({ error: 'You can only modify your own products' });
    }

    // Attach product to request for use in controller
    req.product = product;
    next();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { verifyProductOwnership };