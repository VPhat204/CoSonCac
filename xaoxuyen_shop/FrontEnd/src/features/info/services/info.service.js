import api from '../../../utils/api';

export const infoService = {
  async getProfile() {
    return api.get('/auth/profile');
  },

  async updateProfile(profileData) {
    return api.put('/auth/profile', profileData);
  }
};
