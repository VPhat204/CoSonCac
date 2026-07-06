const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'hon_viet_phuc_trang_super_secret_key_2026';

// Middleware to authenticate JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ message: 'Lỗi xác thực: Không tìm thấy Token!' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Lỗi xác thực: Token đã hết hạn hoặc không hợp lệ!' });
    }
    req.user = user;
    next();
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
