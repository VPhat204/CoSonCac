/**
 * settingsApi.js
 * Giao tiếp với /api/settings
 */

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('token') || null;
}

function authHeaders() {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/** Lấy cài đặt của user hiện tại */
export async function fetchSettings() {
  const res = await fetch(`${BASE}/settings`, { headers: authHeaders() });
  if (!res.ok) throw new Error('Không thể tải cài đặt.');
  return res.json();
}

/**
 * Cập nhật một hoặc nhiều trường cài đặt.
 * @param {object} patch - Chỉ các trường cần thay đổi, VD: { theme: 'dark' }
 */
export async function saveSettings(patch) {
  const res = await fetch(`${BASE}/settings`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error('Không thể lưu cài đặt.');
  return res.json();
}

/** Đặt lại tất cả cài đặt về mặc định */
export async function resetSettings() {
  const res = await fetch(`${BASE}/settings/reset`, {
    method: 'POST',
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Không thể đặt lại cài đặt.');
  return res.json();
}
