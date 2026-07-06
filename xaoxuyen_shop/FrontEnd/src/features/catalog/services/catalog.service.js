import api from '../../../utils/api';

export const catalogService = {
  async getProducts(categoryId = '', sortBy = 'popular', keyword = '') {
    const url = `/products?categoryId=${categoryId}&sortBy=${sortBy}&keyword=${encodeURIComponent(keyword)}`;
    return api.get(url);
  },

  async getCategories() {
    return api.get('/products/categories');
  },

  async getProduct(productId) {
    return api.get(`/products/${productId}`);
  },

  async getReviews(productId) {
    return api.get(`/products/${productId}/reviews`);
  },

  async submitReview(productId, reviewData) {
    return api.post(`/products/${productId}/reviews`, reviewData);
  }
};
