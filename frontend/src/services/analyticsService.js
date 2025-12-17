import api from './api';

export const analyticsService = {
  getSellerAnalytics: async () => {
  const response = await api.get('/seller/analytics/analytics'); // Changed path
  return response.data.analytics;
}
};