// src/components/customer/ProductList.jsx
import React, { useState, useEffect } from 'react';
import { ProductGridCard } from './ProductGridCard';
import { ProductDetailDrawer } from './ProductDetailDrawer';
import { productService } from '../../services/productService';
import { Loader } from '../retroui/loader';
import { Alert, AlertDescription } from '../retroui/alert';

export const ProductList = ({ category = null, searchTerm = '' }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [category, searchTerm]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let data;
      if (searchTerm) {
        data = await productService.searchProducts(searchTerm);
      } else if (category) {
        data = await productService.getProductsByCategory(category);
      } else {
        data = await productService.getAllProducts();
      }
      
      // DEBUG: Log what you're receiving
      console.log('Products data received:', data);
      console.log('Is array?', Array.isArray(data));
      
      // Handle different response structures
      if (Array.isArray(data)) {
        setProducts(data);
      } else if (data?.products && Array.isArray(data.products)) {
        // Backend might wrap in { products: [...] }
        setProducts(data.products);
      } else if (data?.data && Array.isArray(data.data)) {
        // Or { data: [...] }
        setProducts(data.data);
      } else {
        console.error('Unexpected data format:', data);
        setProducts([]);
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!Array.isArray(products) || products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-2xl font-black text-gray-600">No products found</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductGridCard
            key={product._id}
            product={product}
            onClick={handleProductClick}
          />
        ))}
      </div>

      <ProductDetailDrawer
        product={selectedProduct}
        isOpen={drawerOpen}
        onClose={handleCloseDrawer}
      />
    </>
  );
};