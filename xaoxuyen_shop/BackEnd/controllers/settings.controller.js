const db = require('../config/db');

/**
 * GET /api/settings
 * Lấy cài đặt của user hiện tại.
 * Nếu chưa có bản ghi → tạo mặc định rồi trả về.
 */
const getSettings = async (req, res) => {
  const userId = req.user.id;
  try {
    let [rows] = await db.query(
      'SELECT * FROM user_settings WHERE user_id = ?',
      [userId]
    );

    // Tự động tạo nếu chưa tồn tại (đăng ký trước khi có bảng này)
    if (rows.length === 0) {
      await db.query(
        'INSERT IGNORE INTO user_settings (user_id) VALUES (?)',
        [userId]
      );
      [rows] = await db.query(
        'SELECT * FROM user_settings WHERE user_id = ?',
        [userId]
      );
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('getSettings error:', err);
    res.status(500).json({ message: 'Lỗi khi lấy cài đặt người dùng.' });
  }
};

/**
 * PUT /api/settings
 * Cập nhật một hoặc nhiều trường cài đặt.
 * Body chỉ cần chứa các trường cần cập nhật.
 */
const updateSettings = async (req, res) => {
  const userId = req.user.id;

  // Các cột được phép cập nhật
  const ALLOWED = new Set([
    'theme', 'font_size', 'language',
    'notif_order_updates', 'notif_promotions', 'notif_new_products',
    'notif_system_alerts', 'notif_email_digest', 'notif_sms',
    'two_fa_enabled',
    'priv_profile_public', 'priv_activity_log',
    'priv_data_collection', 'priv_third_party',
  ]);

  // Lọc chỉ giữ lại keys hợp lệ
  const fields = Object.keys(req.body).filter(k => ALLOWED.has(k));
  if (fields.length === 0) {
    return res.status(400).json({ message: 'Không có trường hợp lệ nào để cập nhật.' });
  }

  const values = fields.map(k => req.body[k]);
  const setClause = fields.map(k => `\`${k}\` = ?`).join(', ');

  try {
    // Đảm bảo bản ghi tồn tại
    await db.query(
      'INSERT IGNORE INTO user_settings (user_id) VALUES (?)',
      [userId]
    );

    await db.query(
      `UPDATE user_settings SET ${setClause} WHERE user_id = ?`,
      [...values, userId]
    );

    // Trả về bản ghi đã cập nhật
    const [rows] = await db.query(
      'SELECT * FROM user_settings WHERE user_id = ?',
      [userId]
    );
    res.json({ message: 'Đã lưu cài đặt thành công.', settings: rows[0] });
  } catch (err) {
    console.error('updateSettings error:', err);
    res.status(500).json({ message: 'Lỗi khi cập nhật cài đặt người dùng.' });
  }
};

/**
 * POST /api/settings/reset
 * Đặt lại tất cả cài đặt về mặc định.
 */
const resetSettings = async (req, res) => {
  const userId = req.user.id;
  try {
    await db.query('DELETE FROM user_settings WHERE user_id = ?', [userId]);
    await db.query(
      'INSERT INTO user_settings (user_id) VALUES (?)',
      [userId]
    );
    const [rows] = await db.query(
      'SELECT * FROM user_settings WHERE user_id = ?',
      [userId]
    );
    res.json({ message: 'Đã đặt lại cài đặt về mặc định.', settings: rows[0] });
  } catch (err) {
    console.error('resetSettings error:', err);
    res.status(500).json({ message: 'Lỗi khi đặt lại cài đặt.' });
  }
};

/**
 * GET /api/settings/system
 * Lấy cấu hình hệ thống (Public/Admin)
 */
const getSystemSettings = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT setting_key, setting_value FROM system_settings');
    const settings = {};
    rows.forEach(r => {
      let val = r.setting_value;
      if (val === '1') val = true;
      else if (val === '0') val = false;
      settings[r.setting_key] = val;
    });
    res.status(200).json(settings);
  } catch (err) {
    console.error('getSystemSettings error:', err);
    res.status(500).json({ message: 'Lỗi khi lấy cấu hình hệ thống!' });
  }
};

/**
 * PUT /api/settings/system
 * Cập nhật cấu hình hệ thống (Admin only)
 */
const updateSystemSettings = async (req, res) => {
  const settingsData = req.body;
  const ALLOWED_KEYS = new Set([
    'store_name', 'phone', 'email', 'address',
    'bank_name', 'account_number', 'account_holder',
    'momo_enabled', 'vnpay_enabled',
    'new_order_email', 'low_stock_email', 'new_user_email', 'browser_push'
  ]);

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    for (const key of Object.keys(settingsData)) {
      if (ALLOWED_KEYS.has(key)) {
        let val = settingsData[key];
        if (typeof val === 'boolean') {
          val = val ? '1' : '0';
        }
        await connection.query(
          'INSERT INTO system_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
          [key, val, val]
        );
      }
    }

    await connection.commit();
    res.status(200).json({ message: 'Đã lưu cấu hình hệ thống thành công!' });
  } catch (err) {
    await connection.rollback();
    console.error('updateSystemSettings error:', err);
    res.status(500).json({ message: 'Lỗi khi cập nhật cấu hình hệ thống!' });
  } finally {
    connection.release();
  }
};

module.exports = { 
  getSettings, 
  updateSettings, 
  resetSettings,
  getSystemSettings,
  updateSystemSettings
};
