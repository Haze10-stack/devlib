import api from './api';

export const cartService = {
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data.cart || response.data;
  },

  addToCart: async (productId, quantity = 1, variantId = null) => {
    const response = await api.post('/cart/add', { 
      productID: productId,  // Backend expects productID
      quantity, 
      variant: variantId || '' // Backend expects variant
    });
    return response.data.cart || response.data;
  },

updateCartItem: async (itemId, quantity, productId, variant = '') => {
  const response = await api.put('/cart/update', { 
    productID: productId,  // Need actual product ID, not cart item ID
    quantity,
    variant: variant
  });
  return response.data.cart || response.data;
},

removeFromCart: async (itemId, productId, variant = '') => {
  const response = await api.delete(`/cart/remove?productID=${productId}&variant=${encodeURIComponent(variant)}`);
  return response.data.cart || response.data;
},
  clearCart: async () => {
    const response = await api.delete('/cart/clear');
    return response.data.cart || response.data;
  }
};