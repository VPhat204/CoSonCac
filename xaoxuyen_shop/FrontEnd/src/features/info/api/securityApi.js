/**
 * securityApi.js
 * API service cho các tính năng bảo mật: đổi mật khẩu OTP, sessions, 2FA, khóa TK
 */
import api from '../../../utils/api';

export const securityApi = {
  // ── Đổi mật khẩu qua OTP ──────────────────────────────────────────────────
  /** Bước 1: Xác minh mật khẩu cũ + email → gửi OTP về mail */
  requestChangePasswordOTP: (email, currentPassword) =>
    api.post('/auth/change-password/request-otp', { email, currentPassword }),

  /** Bước 2: Xác minh OTP + đặt mật khẩu mới */
  verifyChangePasswordOTP: (email, otpCode, newPassword) =>
    api.post('/auth/change-password/verify-otp', { email, otpCode, newPassword }),

  // ── Phiên đăng nhập ───────────────────────────────────────────────────────
  getSessions: () =>
    api.get('/auth/sessions'),

  deleteSession: (sessionId) =>
    api.delete(`/auth/sessions/${sessionId}`),

  // ── Yêu cầu khóa tài khoản ───────────────────────────────────────────────
  requestDeactivate: (reason) =>
    api.post('/auth/deactivate-request', { reason }),

  // ── Xác thực 2FA qua settings API ────────────────────────────────────────
  /** Bật/tắt 2FA — gọi settings API (not auth) */
  toggle2FA: (enabled) =>
    api.put('/settings', { two_fa_enabled: enabled ? 1 : 0 }),

  /** Load 2FA status */
  get2FAStatus: () =>
    api.get('/settings').then(s => Boolean(s.two_fa_enabled)),
};

// ── Login verify OTP (2FA) ────────────────────────────────────────────────────
export const verifyLoginOTP = (email, otpCode) =>
  api.post('/auth/login/verify-otp', { email, otpCode });
