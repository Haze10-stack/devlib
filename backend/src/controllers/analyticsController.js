const Order = require('../models/Order');
const Product = require('../models/Product');

// Get seller analytics
const getSellerAnalytics = async (req, res) => {
  try {
    const sellerId = req.session.userId;

    // Get all orders containing seller's products
    const orders = await Order.find({
      'items.sellerID': sellerId,
      status: 'placed' // Only count non-cancelled orders
    });

    // Calculate total sales count and revenue
    let totalSalesCount = 0;
    let totalRevenue = 0;
    const productPerformance = {};

    orders.forEach(order => {
      order.items.forEach(item => {
        // Only process items from this seller
        if (item.sellerID.toString() === sellerId) {
          totalSalesCount += item.quantity;
          totalRevenue += item.price * item.quantity;

          // Track per-product performance
          const productId = item.productID.toString();
          if (!productPerformance[productId]) {
            productPerformance[productId] = {
              productID: productId,
              name: item.name,
              totalSold: 0,
              revenue: 0
            };
          }
          productPerformance[productId].totalSold += item.quantity;
          productPerformance[productId].revenue += item.price * item.quantity;
        }
      });
    });

    // Convert product performance object to array and sort by revenue
    const productPerformanceArray = Object.values(productPerformance)
      .sort((a, b) => b.revenue - a.revenue);

    // Get seller's products for additional context
    const products = await Product.find({ sellerID: sellerId });
    const totalProducts = products.length;

    res.json({
      analytics: {
        totalSalesCount,
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        totalProducts,
        productPerformance: productPerformanceArray
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get detailed product performance (optional - for deeper insights)
const getProductPerformance = async (req, res) => {
  try {
    const sellerId = req.session.userId;
    const { productId } = req.params;

    // Verify product belongs to seller
    const product = await Product.findOne({ _id: productId, sellerID: sellerId });
    if (!product) {
      return res.status(404).json({ error: 'Product not found or access denied' });
    }

    // Get all orders containing this product
    const orders = await Order.find({
      'items.productID': productId,
      'items.sellerID': sellerId,
      status: 'placed'
    });

    let totalSold = 0;
    let totalRevenue = 0;
    const variantPerformance = {};

    orders.forEach(order => {
      order.items.forEach(item => {
        if (item.productID.toString() === productId && item.sellerID.toString() === sellerId) {
          totalSold += item.quantity;
          totalRevenue += item.price * item.quantity;

          // Track variant performance if variants exist
          if (item.variant) {
            if (!variantPerformance[item.variant]) {
              variantPerformance[item.variant] = {
                variant: item.variant,
                sold: 0,
                revenue: 0
              };
            }
            variantPerformance[item.variant].sold += item.quantity;
            variantPerformance[item.variant].revenue += item.price * item.quantity;
          }
        }
      });
    });

    const variantPerformanceArray = Object.values(variantPerformance);

    res.json({
      productPerformance: {
        productID: product._id,
        name: product.name,
        currentStock: product.quantity,
        totalSold,
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        variantPerformance: variantPerformanceArray
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getSellerAnalytics,
  getProductPerformance
};