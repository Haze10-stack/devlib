const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get customer's cart
const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ customerID: req.session.userId }).populate('items.productID', 'name price imageURL');
    
    if (!cart) {
      // Create empty cart if doesn't exist
      cart = await Cart.create({
        customerID: req.session.userId,
        items: []
      });
    }

    res.json({ cart });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add product to cart
const addToCart = async (req, res) => {
  try {
    const { productID, quantity, variant } = req.body;

    // Validation
    if (!productID || !quantity || quantity < 1) {
      return res.status(400).json({ error: 'Product ID and valid quantity are required' });
    }

    // Check if product exists
    const product = await Product.findById(productID);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check stock
    if (product.quantity < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    // Find or create cart
    let cart = await Cart.findOne({ customerID: req.session.userId });
    if (!cart) {
      cart = await Cart.create({
        customerID: req.session.userId,
        items: []
      });
    }

    // Check if product already in cart (with same variant)
    const existingItemIndex = cart.items.findIndex(
      item => item.productID.toString() === productID && item.variant === (variant || '')
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        productID,
        name: product.name,
        price: product.price,
        quantity,
        variant: variant || '',
        sellerID: product.sellerID
      });
    }

    await cart.save();
    await cart.populate('items.productID', 'name price imageURL');

    res.json({
      message: 'Product added to cart',
      cart
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update cart item quantity/variant
const updateCartItem = async (req, res) => {
  try {
    const { productID, quantity, variant } = req.body;

    if (!productID || !quantity || quantity < 1) {
      return res.status(400).json({ error: 'Product ID and valid quantity are required' });
    }

    const cart = await Cart.findOne({ customerID: req.session.userId });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    // Find item in cart
    const itemIndex = cart.items.findIndex(
      item => item.productID.toString() === productID && item.variant === (variant || '')
    );

    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    // Check stock
    const product = await Product.findById(productID);
    if (product.quantity < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    // Update quantity
    cart.items[itemIndex].quantity = quantity;
    await cart.save();
    await cart.populate('items.productID', 'name price imageURL');

    res.json({
      message: 'Cart updated',
      cart
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const { productID, variant } = req.query; // Change from req.body to req.query

    if (!productID) {
      return res.status(400).json({ error: 'Product ID is required' });
    }

    const cart = await Cart.findOne({ customerID: req.session.userId });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    // Remove item
    cart.items = cart.items.filter(
      item => !(item.productID.toString() === productID && item.variant === (variant || ''))
    );

    await cart.save();
    await cart.populate('items.productID', 'name price imageURL');

    res.json({
      message: 'Item removed from cart',
      cart
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Clear entire cart
const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ customerID: req.session.userId });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items = [];
    await cart.save();

    res.json({
      message: 'Cart cleared',
      cart
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};