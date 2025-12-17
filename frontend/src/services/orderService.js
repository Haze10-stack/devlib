import api from './api';

export const orderService = {
  // Customer endpoints
  createOrder: async (orderData) => {
    const response = await api.post('/orders', orderData);
    return response.data.order || response.data;
  },

  getCustomerOrders: async () => {
    const response = await api.get('/orders');
    return response.data.orders || response.data; // Unwrap orders array
  },

  getOrderById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data.order || response.data;
  },

  cancelOrder: async (id) => {
    const response = await api.put(`/orders/${id}/cancel`);
    return response.data.order || response.data;
  },

  // Seller endpoints
  getSellerOrders: async () => {
    const response = await api.get('/seller/orders');
    return response.data.orders || response.data; // Unwrap orders array
  },

  updateOrderStatus: async (id, status) => {
    const response = await api.put(`/seller/orders/${id}/status`, { status });
    return response.data.order || response.data;
  }
};