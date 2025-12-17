import React, { createContext, useState, useEffect, useContext } from 'react';
import { cartService } from '../services/cartService';
import { AuthContext } from './AuthContext';
import { toast } from 'sonner';

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, user, loading: authLoading } = useContext(AuthContext);

  useEffect(() => {
    // Wait for auth to finish loading before checking user role
    if (authLoading) return;
    
    // Only fetch cart if authenticated AND user is a customer
    if (isAuthenticated && user?.role === 'customer') {
      fetchCart();
    } else {
      setCart(null);
    }
  }, [isAuthenticated, user, authLoading]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await cartService.getCart();
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1, variantId = null) => {
    try {
      const data = await cartService.addToCart(productId, quantity, variantId);
      setCart(data);
      toast.success('Added to cart!');
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
      throw error;
    }
  };

  const updateCartItem = async (itemId, quantity, productId, variant = '') => {
    try {
      const data = await cartService.updateCartItem(itemId, quantity, productId, variant);
      setCart(data);
      toast.success('Cart updated!');
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update cart');
      throw error;
    }
  };

  const removeFromCart = async (itemId, productId, variant = '') => {
    try {
      const data = await cartService.removeFromCart(itemId, productId, variant);
      console.log('Data received from removeFromCart:', data);
      console.log('Setting cart to:', data);
      setCart(data);
      toast.success('Removed from cart!');
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove item');
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      await cartService.clearCart();
      setCart(null);
      toast.success('Cart cleared!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to clear cart');
      throw error;
    }
  };

  const getCartItemCount = () => {
    return cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;
  };

  const getCartTotal = () => {
    return cart?.totalAmount || 0;
  };

  const value = {
    cart,
    loading,
    fetchCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartItemCount,
    getCartTotal
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};