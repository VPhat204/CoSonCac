import api from '../../../utils/api';

export const ordersService = {
  async getOrderHistory() {
    return api.get('/orders/history');
  },

  async cancelOrder(orderId, reason) {
    return api.put(`/orders/${orderId}/cancel`, { reason });
  }
};
