const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'hon_viet_phuc_trang_super_secret_key_2026';

const db = require('../config/db');
const crypto = require('crypto');

// Middleware to authenticate JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ message: 'Lỗi xác thực: Không tìm thấy Token!' });
  }

  jwt.verify(token, JWT_SECRET, async (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Lỗi xác thực: Token đã hết hạn hoặc không hợp lệ!' });
    }

    try {
      const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

      // Kiểm tra xem session có bị vô hiệu hóa chủ động không (is_active = 0)
      const [sessions] = await db.query(
        'SELECT id, is_active FROM user_sessions WHERE token_hash = ?',
        [tokenHash]
      );

      if (sessions.length > 0 && sessions[0].is_active === 0) {
        // Token này đã bị logout chủ động (đổi mật khẩu, đăng xuất từ xa)
        return res.status(401).json({ message: 'Lỗi xác thực: Phiên đăng nhập đã bị đăng xuất!' });
      }

      if (sessions.length === 0) {
        // Token hợp lệ nhưng chưa có trong bảng session
        // (login trước khi có session tracking) → tự động đăng ký session mới
        const userAgent = req.headers['user-agent'] || 'Unknown Device';
        let device = 'Thiết bị khác';
        if (userAgent.includes('Windows'))      device = 'Windows PC';
        else if (userAgent.includes('iPhone'))  device = 'iPhone / iOS';
        else if (userAgent.includes('Android')) device = 'Điện thoại Android';
        const browser = userAgent.includes('Chrome') ? 'Chrome'
                      : userAgent.includes('Firefox') ? 'Firefox'
                      : userAgent.includes('Safari') ? 'Safari' : 'Trình duyệt web';
        const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
        const location  = (ipAddress === '127.0.0.1' || ipAddress.startsWith('::')) ? 'Localhost' : 'Việt Nam';

        await db.query(
          `INSERT IGNORE INTO user_sessions (user_id, token_hash, device, location, ip_address, is_active)
           VALUES (?, ?, ?, ?, ?, 1)`,
          [user.id, tokenHash, `${browser} trên ${device}`, location, ipAddress]
        ).catch(() => {}); // Bỏ qua lỗi insert trùng
      } else {
        // Session đang active → cập nhật last_active_at
        await db.query(
          'UPDATE user_sessions SET last_active_at = CURRENT_TIMESTAMP WHERE token_hash = ?',
          [tokenHash]
        ).catch(() => {});
      }

      req.user = user;
      next();
    } catch (dbErr) {
      console.error('Lỗi khi kiểm tra session:', dbErr.message);
      // Lỗi DB không được ảnh hưởng đến trải nghiệm người dùng
      req.user = user;
      next();
    }
  });
};

// Middleware to authorize Admin only
const authorizeAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Lỗi xác thực: Chưa đăng nhập!' });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Từ chối truy cập: Quyền Admin mới được phép thực hiện thao tác này!' });
  }

  next();
};

module.exports = {
  authenticateToken,
  authorizeAdmin
};
