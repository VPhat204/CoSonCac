import api from '../../../utils/api';

export const checkoutService = {
  async getProfile() {
    return api.get('/auth/profile');
  },

  async placeOrder(orderData) {
    return api.post('/orders', orderData);
  }
};
