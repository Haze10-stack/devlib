const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Place order from cart
const placeOrder = async (req, res) => {
  try {
    // Get customer's cart
    const cart = await Cart.findOne({ customerID: req.session.userId });
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Verify stock availability for all items
    for (const item of cart.items) {
      const product = await Product.findById(item.productID);
      if (!product) {
        return res.status(404).json({ error: `Product ${item.name} not found` });
      }
      if (product.quantity < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for ${item.name}. Available: ${product.quantity}` 
        });
      }
    }

    // Calculate total amount
    const totalAmount = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Create order
    const order = await Order.create({
      customerID: req.session.userId,
      items: cart.items,
      totalAmount,
      status: 'placed'
    });

    // Reduce product quantities
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(
        item.productID,
        { $inc: { quantity: -item.quantity } }
      );
    }

    // Clear cart
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: 'Order placed successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get customer's order history
const getOrderHistory = async (req, res) => {
  try {
    const orders = await Order.find({ customerID: req.session.userId })
      .sort({ createdAt: -1 })
      .populate('items.productID', 'name imageURL');

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single order by ID
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.productID', 'name imageURL');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Verify order belongs to customer
    if (order.customerID.toString() !== req.session.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cancel order item
const cancelOrderItem = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { productID, variant } = req.body;

    if (!productID) {
      return res.status(400).json({ error: 'Product ID is required' });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Verify order belongs to customer
    if (order.customerID.toString() !== req.session.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Check if order is already cancelled
    if (order.status === 'cancelled') {
      return res.status(400).json({ error: 'Order is already cancelled' });
    }

    // Find the item to cancel
    const itemIndex = order.items.findIndex(
      item => item.productID.toString() === productID && item.variant === (variant || '')
    );

    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in order' });
    }

    const cancelledItem = order.items[itemIndex];

    // Restore product quantity
    await Product.findByIdAndUpdate(
      productID,
      { $inc: { quantity: cancelledItem.quantity } }
    );

    // Remove item from order
    order.items.splice(itemIndex, 1);

    // If no items left, mark entire order as cancelled
    if (order.items.length === 0) {
      order.status = 'cancelled';
      order.totalAmount = 0;
    } else {
      // Recalculate total amount
      order.totalAmount = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    await order.save();

    res.json({
      message: 'Item cancelled successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Cancel entire order
const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Verify order belongs to customer
    if (order.customerID.toString() !== req.session.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Check if order is already cancelled
    if (order.status === 'cancelled') {
      return res.status(400).json({ error: 'Order is already cancelled' });
    }

    // Restore product quantities for all items
    for (const item of order.items) {
      await Product.findByIdAndUpdate(
        item.productID,
        { $inc: { quantity: item.quantity } }
      );
    }

    // Mark order as cancelled
    order.status = 'cancelled';
    await order.save();

    res.json({
      message: 'Order cancelled successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all orders containing seller's products
const getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.session.userId;
    
    // Find orders that contain items from this seller
    const orders = await Order.find({
      'items.sellerID': sellerId
    })
    .populate('customerID', 'name email')
    .populate('items.productID')
    .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    
    const validStatuses = ['placed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status, updatedAt: Date.now() },
      { new: true }
    )
    .populate('customerID', 'name email')
    .populate('items.productID');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  placeOrder,
  getOrderHistory,
  getOrderById,
  cancelOrderItem,
  cancelOrder,
  getSellerOrders,
  updateOrderStatus
};