import api from '../../../utils/api';

export const infoService = {
  async getProfile() {
    return api.get('/auth/profile');
  },

  async updateProfile(profileData) {
    return api.put('/auth/profile', profileData);
  },

  async getAddresses() {
    return api.get('/addresses');
  },

  async createAddress(addressData) {
    return api.post('/addresses', addressData);
  },

  async updateAddress(id, addressData) {
    return api.put(`/addresses/${id}`, addressData);
  },

  async deleteAddress(id) {
    return api.delete(`/addresses/${id}`);
  },

  async setDefaultAddress(id) {
    return api.put(`/addresses/${id}/default`);
  }
};
