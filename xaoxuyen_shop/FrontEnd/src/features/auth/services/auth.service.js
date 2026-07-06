import api from '../../../utils/api';

export const authService = {
  async login(email, password) {
    return api.post('/auth/login', { email, password });
  },

  async register(userData) {
    return api.post('/auth/register', userData);
  },

  async forgotPassword(email) {
    // Currently, we don't have a forgot password backend endpoint,
    // so we simulate sending instructions for 1 second.
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ message: 'Hướng dẫn khôi phục mật khẩu đã được gửi đến email của bạn.' });
      }, 1000);
    });
  }
};
