import api from '../../../utils/api';

export const adminService = {
  // Users
  async getUsers() {
    return api.get('/auth/admin/users');
  },

  async createUser(userData) {
    return api.post('/auth/register', userData);
  },

  async updateUser(userId, userData) {
    return api.put(`/auth/admin/users/${userId}`, userData);
  },

  async updateUserStatus(userId, status) {
    return api.put(`/auth/admin/users/${userId}/status`, { status });
  },

  async updateUserRole(userId, role) {
    return api.put(`/auth/admin/users/${userId}/role`, { role });
  },

  // Orders
  async getAdminOrders() {
    return api.get('/orders/admin');
  },

  async getDashboardStats(period = 'week', offset = 0) {
    return api.get(`/orders/admin/dashboard-stats?period=${period}&offset=${offset}`);
  },

  async updateOrderStatus(orderId, orderStatus) {
    return api.put(`/orders/admin/${orderId}`, { orderStatus });
  },

  async sendOrderEmail(orderId) {
    return api.post(`/orders/admin/${orderId}/send-email`);
  },

  // Inventory / Products
  async getInventoryItems() {
    return api.get('/products?status=all');
  },

  async getCategories() {
    return api.get('/products/categories');
  },

  async getProduct(productId) {
    return api.get(`/products/${productId}`);
  },

  async createProduct(productData) {
    return api.post('/products', productData);
  },

  async updateProduct(productId, productData) {
    return api.put(`/products/${productId}`, productData);
  },

  async deleteProduct(productId) {
    return api.delete(`/products/${productId}`);
  },

  async getSystemSettings() {
    return api.get('/settings/system');
  },

  async updateSystemSettings(settingsData) {
    return api.put('/settings/system', settingsData);
  }
};
