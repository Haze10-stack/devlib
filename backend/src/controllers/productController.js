const Product = require('../models/Product');
const multer = require('multer');
const path = require('path');

// multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // kept a limit of 5 mb
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|webp/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  }
}).single('image');

// Get all products with optional filtering
const getAllProducts = async (req, res) => {
  try {
    const { category, subCategory } = req.query;
    
    const filter = {};
    if (category) filter.category = category;
    if (subCategory) filter.subCategory = subCategory;

    const products = await Product.find(filter).populate('sellerID', 'name email');
    res.json(products);  // Return array directly
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single product by ID
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('sellerID', 'name email');
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);  // Return object directly
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Create new product (seller only)
const createProduct = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    try {
      const { name, description, price, category, subCategory, quantity, variants } = req.body;

      // Validation
      if (!name || !description || !price || !category || !subCategory || quantity === undefined) {
        return res.status(400).json({ error: 'All required fields must be provided' });
      }

      // Parse variants if it's a JSON string
      let parsedVariants = [];
      if (variants) {
        parsedVariants = typeof variants === 'string' ? JSON.parse(variants) : variants;
      }

      const product = await Product.create({
        name,
        description,
        price: Number(price),
        category,
        subCategory,
        quantity: Number(quantity),
        variants: parsedVariants,
        sellerID: req.session.userId,
        imageURL: req.file ? `/uploads/${req.file.filename}` : ''
      });

      res.status(201).json({
        message: 'Product created successfully',
        product
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
};

// Update product (seller only, own products)
const updateProduct = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    try {
      const { name, description, price, category, subCategory, quantity, variants } = req.body;
      
      const updateData = {};
      if (name) updateData.name = name;
      if (description) updateData.description = description;
      if (price) updateData.price = Number(price);
      if (category) updateData.category = category;
      if (subCategory) updateData.subCategory = subCategory;
      if (quantity !== undefined) updateData.quantity = Number(quantity);
      if (variants) {
        updateData.variants = typeof variants === 'string' ? JSON.parse(variants) : variants;
      }
      if (req.file) {
        updateData.imageURL = `/uploads/${req.file.filename}`;
      }

      updateData.updatedAt = Date.now();

      const product = await Product.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      );

      res.json({
        message: 'Product updated successfully',
        product
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
};

// Delete product (seller only, own products)
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get seller's own products
const getSellerProducts = async (req, res) => {
  try {
    const products = await Product.find({ sellerID: req.session.userId });
    res.json(products);  // Return array directly
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getSellerProducts
};


/* 
Imports
-Product → The Mongoose model for product documents.
-multer → Middleware for handling file/image uploads.
-path → Utility for handling file extensions safely.

Multer Configuration (Image Uploads)
-Saves product images to uploads/ folder.
-Filenames = timestamp + original extension (to avoid duplicates).
-Restricts files to jpeg/jpg/png/webp.
-Maximum upload size = 5MB.
-Only one image per product (.single('image')).

getAllProducts (Customer Browsing)
-Lets customers view all products.
-Supports optional filters by category and subCategory.
-Uses .populate('sellerID', 'name email') → includes seller details in response.

getProductById (Customer Product Details)
-Fetches a single product by its ID.
-Includes seller details (name & email).
-Returns 404 if product not found.

createProduct (Seller Only)
-Handles product creation for sellers.
-Uploads product image (via Multer).

Validates required fields:
-name, description, price, category, subCategory, quantity.
-Parses variants if provided (e.g. colors, sizes).
-Links product to seller via req.session.userId.
-Stores uploaded image URL.
-Returns newly created product.

updateProduct (Seller Only)
-Handles editing product details.
-Updates only fields that are provided.
-If a new image is uploaded, replaces old image.
-Parses and updates variants.
-Adds updatedAt timestamp automatically.
-Returns updated product.

deleteProduct (Seller Only)
-Deletes product by its ID.
-Returns success message after deletion.

getSellerProducts (Seller Dashboard)
-Fetches all products belonging to the logged-in seller.
-Uses req.session.userId to identify seller.

*/