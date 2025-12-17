import api from './api';

export const productService = {
  // Customer endpoints
  getAllProducts: async (params = {}) => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getProductsByCategory: async (category) => {
    const response = await api.get('/products', { params: { category } });
    return response.data;
  },

  searchProducts: async (searchTerm) => {
    const response = await api.get('/products', { params: { search: searchTerm } });
    return response.data;
  },

  // Seller endpoints
 getSellerProducts: async () => {
    const response = await api.get('/products/seller/my-products');
    return response.data;
  },

  createProduct: async (productData) => {
    const response = await api.post('/products', productData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  updateProduct: async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  }
};