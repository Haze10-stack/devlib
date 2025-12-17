export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const UPLOADS_BASE_URL = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';

export const USER_ROLES = {
  CUSTOMER: 'customer',
  SELLER: 'seller'
};

export const ORDER_STATUS = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled'
};

export const CATEGORIES = [
  'Electronics',
  'Clothing',
  'Home & Kitchen',
  'Books',
  'Sports',
  'Beauty',
  'Toys',
  'Other'
];

// Helper function to get full image URL
export const getImageUrl = (imageURL) => {
  if (!imageURL) return 'https://via.placeholder.com/400';
  if (imageURL.startsWith('http')) return imageURL;
  return `${UPLOADS_BASE_URL}${imageURL}`;
};