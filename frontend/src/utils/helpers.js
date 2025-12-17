export const getImageUrl = (imagePath) => {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  if (!imagePath) return 'https://via.placeholder.com/150';
  if (imagePath.startsWith('http')) return imagePath;
  return `${API_URL}${imagePath}`;
};