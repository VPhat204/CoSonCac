/**
 * notificationsApi.js
 * API service cho tuỳ chọn thông báo – lưu trực tiếp vào DB user_settings
 */
import api from '../../../utils/api';

// Map giữa key FE ↔ cột DB
const KEY_MAP = {
  orderUpdates: 'notif_order_updates',
  promotions:   'notif_promotions',
  newProducts:  'notif_new_products',
  systemAlerts: 'notif_system_alerts',
  emailDigest:  'notif_email_digest',
  smsNotif:     'notif_sms',
};

// Lấy cài đặt thông báo từ DB và chuyển về camelCase FE
export const getNotificationSettings = async () => {
  const data = await api.get('/settings');
  return {
    orderUpdates: Boolean(data.notif_order_updates),
    promotions:   Boolean(data.notif_promotions),
    newProducts:  Boolean(data.notif_new_products),
    systemAlerts: Boolean(data.notif_system_alerts),
    emailDigest:  Boolean(data.notif_email_digest),
    smsNotif:     Boolean(data.notif_sms),
  };
};

// Cập nhật một trường thông báo
export const updateNotificationSetting = (feKey, value) => {
  const dbKey = KEY_MAP[feKey];
  if (!dbKey) return Promise.reject(new Error(`Invalid notification key: ${feKey}`));
  return api.put('/settings', { [dbKey]: value ? 1 : 0 });
};

// Cập nhật nhiều trường cùng lúc
export const updateAllNotificationSettings = (settings) => {
  const body = {};
  Object.entries(settings).forEach(([feKey, value]) => {
    const dbKey = KEY_MAP[feKey];
    if (dbKey) body[dbKey] = value ? 1 : 0;
  });
  return api.put('/settings', body);
};
