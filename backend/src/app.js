const express = require('express');
const session = require('express-session');
const cors = require('cors');
const sessionConfig = require('./config/session');
const path = require('path');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // ✅ Already correct
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session(sessionConfig));

// Serve uploaded images
app.use('/uploads', express.static('uploads'));

// Routes with /api prefix
app.use('/api/auth', require('./routes/authRoutes'));           // ✅ Added /api
app.use('/api/products', require('./routes/productRoutes'));    // ✅ Added /api
app.use('/api/cart', require('./routes/cartRoutes'));           // ✅ Added /api
app.use('/api/orders', require('./routes/orderRoutes'));        // ✅ Added /api
app.use('/api/seller/analytics', require('./routes/analyticsRoutes'));
app.use('/api/seller', require('./routes/sellerRoutes')); // For orders


// Health check
app.get('/', (req, res) => {
  res.json({ message: 'E-commerce API is running' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Something went wrong' });
});

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

module.exports = app;