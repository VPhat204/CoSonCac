const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const mailer = require('../utils/mailer');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'hon_viet_phuc_trang_super_secret_key_2026';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// Đăng ký tài khoản mới
exports.register = async (req, res) => {
  const { fullName, email, password, phone, role, gender, dateOfBirth, address } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ Họ tên, Email và Mật khẩu!' });
  }

  try {
    // Kiểm tra email tồn tại
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Email này đã được đăng ký sử dụng!' });
    }

    // Mã hóa mật khẩu
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Xác định vai trò (Mặc định: customer)
    const userRole = role === 'admin' ? 'admin' : 'customer';

    // Thêm vào cơ sở dữ liệu
    const [result] = await db.query(
      `INSERT INTO users (full_name, email, password, phone, role, gender, date_of_birth, address) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [fullName, email, hashedPassword, phone || null, userRole, gender || null, dateOfBirth || null, address || null]
    );

    // Gửi email cảnh báo đăng ký mới cho Admin nếu cấu hình được bật
    if (userRole === 'customer') {
      try {
        const [settingsRows] = await db.query(
          "SELECT setting_key, setting_value FROM system_settings WHERE setting_key IN ('new_user_email', 'email')"
        );
        const newUserEmailEnabled = settingsRows.find(r => r.setting_key === 'new_user_email')?.setting_value === '1';
        const adminEmail = settingsRows.find(r => r.setting_key === 'email')?.setting_value || 'lienhe@cophongcac.vn';

        if (newUserEmailEnabled) {
          await mailer.sendNewUserAdminEmail(adminEmail, {
            full_name: fullName,
            email: email,
            phone: phone
          });
        }
      } catch (err) {
        console.error('Lỗi khi gửi email thông báo đăng ký mới cho Admin:', err.message);
      }
    }

    res.status(201).json({
      message: 'Đăng ký tài khoản thành công!',
      userId: result.insertId
    });
  } catch (error) {
    console.error('Lỗi khi đăng ký:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi xử lý đăng ký!' });
  }
};

async function createSession(userId, token, req) {
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const userAgent = req.headers['user-agent'] || 'Unknown Device';
  
  // Parse device basic info from user agent
  let device = 'Thiết bị khác';
  if (userAgent.includes('Windows')) device = 'Windows PC';
  else if (userAgent.includes('Macintosh')) device = 'MacBook / macOS';
  else if (userAgent.includes('iPhone')) device = 'iPhone / iOS';
  else if (userAgent.includes('iPad')) device = 'iPad / iOS';
  else if (userAgent.includes('Android')) device = 'Điện thoại Android';
  
  const browser = userAgent.includes('Chrome') ? 'Chrome' : 
                  userAgent.includes('Safari') ? 'Safari' : 
                  userAgent.includes('Firefox') ? 'Firefox' : 
                  userAgent.includes('Edge') ? 'Edge' : 'Trình duyệt web';
                  
  const finalDevice = `${browser} trên ${device}`;
  const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
  
  // Fake location based on IP (since we don't have geoip library installed)
  const location = ipAddress === '127.0.0.1' || ipAddress.startsWith('::') ? 'Localhost' : 'Hà Nội, Việt Nam';

  await db.query(
    `INSERT INTO user_sessions (user_id, token_hash, device, location, ip_address, is_active) 
     VALUES (?, ?, ?, ?, ?, 1)`,
    [userId, tokenHash, finalDevice, location, ipAddress]
  );
}

// Đăng nhập tài khoản
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Vui lòng điền đầy đủ Email và Mật khẩu!' });
  }

  try {
    // Lấy thông tin user
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không chính xác!' });
    }

    const user = users[0];

    // So sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không chính xác!' });
    }

    // Kiểm tra tài khoản bị khóa
    if (user.status === 'blocked') {
      return res.status(403).json({ 
        message: 'Tài khoản đã bị khóa, nếu có thắc mắc vui lòng liên hệ tới hotline: 0123456789' 
      });
    }

    // Kiểm tra cài đặt 2FA
    const [settings] = await db.query('SELECT two_fa_enabled FROM user_settings WHERE user_id = ?', [user.id]);
    const is2FAEnabled = settings.length > 0 && settings[0].two_fa_enabled === 1;

    if (is2FAEnabled) {
      // Sinh mã OTP 6 chữ số
      const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
      
      // Lưu OTP vào DB, hết hạn trong 5 phút
      await db.query('DELETE FROM user_otps WHERE email = ? AND otp_type = ?', [user.email, 'login_2fa']);
      await db.query(
        `INSERT INTO user_otps (email, otp_code, otp_type, expires_at) 
         VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL 5 MINUTE))`,
        [user.email, otpCode, 'login_2fa']
      );

      // Gửi OTP về mail
      await mailer.sendOTPEmail(user.email, otpCode, 'login_2fa');

      return res.status(200).json({
        requireOtp: true,
        email: user.email,
        message: 'Mã OTP xác thực 2 bước đã được gửi vào Email của bạn. Vui lòng kiểm tra và điền mã xác thực!'
      });
    }

    // Tạo JWT Token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    // Lưu phiên đăng nhập
    await createSession(user.id, token, req);

    res.status(200).json({
      message: 'Đăng nhập thành công!',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        gender: user.gender,
        dateOfBirth: user.date_of_birth,
        address: user.address,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Lỗi khi đăng nhập:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi xử lý đăng nhập!' });
  }
};

// Lấy thông tin cá nhân hiện tại
exports.getProfile = async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT id, full_name, email, phone, role, gender, date_of_birth, address, avatar, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy thông tin người dùng!' });
    }

    const user = users[0];
    res.status(200).json({
      id: user.id,
      fullName: user.full_name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      gender: user.gender,
      dateOfBirth: user.date_of_birth,
      address: user.address,
      avatar: user.avatar,
      createdAt: user.created_at
    });
  } catch (error) {
    console.error('Lỗi khi lấy thông tin:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy dữ liệu profile!' });
  }
};

// Cập nhật thông tin cá nhân
exports.updateProfile = async (req, res) => {
  const { fullName, phone, gender, dateOfBirth, address, avatar } = req.body;

  let mappedGender = gender;
  if (gender === 'Nam') mappedGender = 'male';
  else if (gender === 'Nữ') mappedGender = 'female';
  else if (gender === 'Khác') mappedGender = 'other';
  else if (gender === '') mappedGender = null;

  const cleanDateOfBirth = dateOfBirth === '' ? null : dateOfBirth;

  try {
    await db.query(
      `UPDATE users 
       SET full_name = COALESCE(?, full_name), 
           phone = COALESCE(?, phone), 
           gender = COALESCE(?, gender), 
           date_of_birth = COALESCE(?, date_of_birth), 
           address = COALESCE(?, address), 
           avatar = COALESCE(?, avatar) 
       WHERE id = ?`,
      [fullName, phone, mappedGender, cleanDateOfBirth, address, avatar, req.user.id]
    );

    res.status(200).json({ message: 'Cập nhật thông tin cá nhân thành công!' });
  } catch (error) {
    console.error('Lỗi khi cập nhật profile:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật profile!' });
  }
};

// Migrate schema to add status column if not exist
async function migrateSchema() {
  try {
    await db.query(`
      ALTER TABLE users 
      ADD COLUMN status ENUM('active', 'pending', 'blocked') NOT NULL DEFAULT 'active'
    `);
    console.log('Successfully migrated users table to include status column.');
  } catch (err) {
    if (!err.message.includes('Duplicate column name') && !err.message.includes('already exists')) {
      console.error('Schema migration error:', err.message);
    }
  }
}
migrateSchema();

// Lấy danh sách người dùng (Admin)
exports.getAllUsersAdmin = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT u.id, u.full_name, u.email, u.phone, u.role, u.gender, u.date_of_birth, u.address, u.status, u.created_at,
             COUNT(o.id) as order_count
      FROM users u
      LEFT JOIN orders o ON u.id = o.user_id
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);
    
    const formatted = rows.map(u => ({
      id: u.id,
      name: u.full_name,
      email: u.email,
      phone: u.phone || 'N/A',
      gender: u.gender || 'male',
      date_of_birth: u.date_of_birth,
      address: u.address || '',
      role: u.role === 'admin' ? 'Quản trị viên' : 'Khách Hàng',
      status: u.status === 'active' ? 'Hoạt động' : u.status === 'pending' ? 'Chờ duyệt' : 'Bị khóa',
      joinDate: new Date(u.created_at).toLocaleDateString('vi-VN'),
      orders: u.order_count
    }));
    
    res.status(200).json(formatted);
  } catch (error) {
    console.error('Lỗi lấy danh sách người dùng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy danh sách người dùng!' });
  }
};

// Cập nhật trạng thái người dùng (Admin)
exports.toggleUserStatusAdmin = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'active', 'pending', 'blocked'
  
  try {
    await db.query('UPDATE users SET status = ? WHERE id = ?', [status, id]);
    res.status(200).json({ message: 'Cập nhật trạng thái người dùng thành công!' });
  } catch (error) {
    console.error('Lỗi cập nhật trạng thái người dùng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật trạng thái!' });
  }
};

// Thay đổi vai trò người dùng (Admin)
exports.changeUserRoleAdmin = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body; // 'admin' or 'customer'
  
  try {
    await db.query('UPDATE users SET role = ? WHERE id = ?', [role, id]);
    res.status(200).json({ message: 'Cập nhật quyền người dùng thành công!' });
  } catch (error) {
    console.error('Lỗi cập nhật quyền người dùng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật quyền!' });
  }
};

// Cập nhật thông tin người dùng bất kỳ (Admin)
exports.updateUserAdmin = async (req, res) => {
  const { id } = req.params;
  const { fullName, phone, gender, dateOfBirth, address, role, status } = req.body;
  
  let mappedGender = gender;
  if (gender === 'Nam' || gender === 'male') mappedGender = 'male';
  else if (gender === 'Nữ' || gender === 'female') mappedGender = 'female';
  else if (gender === 'Khác' || gender === 'other') mappedGender = 'other';
  else mappedGender = null;
  
  const dbRole = role === 'Quản trị viên' || role === 'admin' ? 'admin' : 'customer';
  
  let dbStatus = 'active';
  if (status === 'Hoạt động' || status === 'active') dbStatus = 'active';
  else if (status === 'Chờ duyệt' || status === 'pending') dbStatus = 'pending';
  else if (status === 'Bị khóa' || status === 'blocked' || status === 'Tạm khóa') dbStatus = 'blocked';

  const cleanDateOfBirth = dateOfBirth === '' ? null : dateOfBirth;

  try {
    await db.query(
      `UPDATE users 
       SET full_name = ?, 
           phone = ?, 
           gender = ?, 
           date_of_birth = ?, 
           address = ?, 
           role = ?,
           status = ?
       WHERE id = ?`,
      [fullName, phone || null, mappedGender, cleanDateOfBirth, address || null, dbRole, dbStatus, id]
    );
    res.status(200).json({ message: 'Cập nhật thông tin người dùng thành công!' });
  } catch (error) {
    console.error('Lỗi khi cập nhật người dùng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật thông tin người dùng!' });
  }
};

// Đăng nhập xác thực mã OTP 2FA
exports.loginVerifyOTP = async (req, res) => {
  const { email, otpCode } = req.body;

  if (!email || !otpCode) {
    return res.status(400).json({ message: 'Vui lòng cung cấp Email và mã OTP!' });
  }

  try {
    // Kiểm tra OTP
    const [rows] = await db.query(
      `SELECT * FROM user_otps 
       WHERE email = ? AND otp_code = ? AND otp_type = ? AND expires_at > NOW()`,
      [email, otpCode, 'login_2fa']
    );

    if (rows.length === 0) {
      return res.status(400).json({ message: 'Mã OTP không chính xác hoặc đã hết hạn!' });
    }

    // Xoá OTP đã dùng
    await db.query('DELETE FROM user_otps WHERE email = ? AND otp_type = ?', [email, 'login_2fa']);

    // Lấy thông tin user
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy người dùng!' });
    }

    const user = users[0];

    // Tạo JWT Token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    // Lưu phiên đăng nhập
    await createSession(user.id, token, req);

    res.status(200).json({
      message: 'Đăng nhập thành công!',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        gender: user.gender,
        dateOfBirth: user.date_of_birth,
        address: user.address,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Lỗi xác thực OTP đăng nhập:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi xác thực OTP!' });
  }
};

// Yêu cầu mã OTP đổi mật khẩu
exports.requestChangePasswordOTP = async (req, res) => {
  const { email, currentPassword } = req.body;
  const userId = req.user.id;

  if (!email || !currentPassword) {
    return res.status(400).json({ message: 'Vui lòng cung cấp Email và Mật khẩu hiện tại!' });
  }

  try {
    // Lấy thông tin người dùng
    const [users] = await db.query('SELECT * FROM users WHERE id = ?', [userId]);
    if (users.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy thông tin tài khoản!' });
    }

    const user = users[0];

    // Kiểm tra email
    if (user.email !== email) {
      return res.status(400).json({ message: 'Email cung cấp không trùng khớp với tài khoản!' });
    }

    // So sánh mật khẩu hiện tại
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Mật khẩu hiện tại không chính xác!' });
    }

    // Sinh mã OTP 6 chữ số
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    // Lưu OTP vào DB, hết hạn trong 5 phút
    await db.query('DELETE FROM user_otps WHERE email = ? AND otp_type = ?', [email, 'change_password']);
    await db.query(
      `INSERT INTO user_otps (email, otp_code, otp_type, expires_at) 
       VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL 5 MINUTE))`,
      [email, otpCode, 'change_password']
    );

    // Gửi OTP về mail
    await mailer.sendOTPEmail(email, otpCode, 'change_password');

    res.status(200).json({ message: 'Mã xác thực OTP đã được gửi về Email của bạn!' });
  } catch (error) {
    console.error('Lỗi yêu cầu OTP đổi mật khẩu:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi yêu cầu mã OTP!' });
  }
};

// Xác minh OTP và đổi mật khẩu mới
exports.verifyChangePasswordOTP = async (req, res) => {
  const { email, otpCode, newPassword } = req.body;
  const userId = req.user.id;

  if (!email || !otpCode || !newPassword) {
    return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ thông tin: Email, mã OTP và Mật khẩu mới!' });
  }

  if (newPassword.length < 8) {
    return res.status(400).json({ message: 'Mật khẩu mới phải có ít nhất 8 ký tự!' });
  }

  try {
    // Kiểm tra OTP
    const [rows] = await db.query(
      `SELECT * FROM user_otps 
       WHERE email = ? AND otp_code = ? AND otp_type = ? AND expires_at > NOW()`,
      [email, otpCode, 'change_password']
    );

    if (rows.length === 0) {
      return res.status(400).json({ message: 'Mã OTP không chính xác hoặc đã hết hạn!' });
    }

    // Mã hóa mật khẩu mới
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Cập nhật mật khẩu trong DB
    await db.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, userId]);

    // Xoá OTP đã dùng
    await db.query('DELETE FROM user_otps WHERE email = ? AND otp_type = ?', [email, 'change_password']);

    // Đăng xuất các session khác để bảo mật nếu đổi mật khẩu
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    const currentTokenHash = token ? crypto.createHash('sha256').update(token).digest('hex') : null;

    if (currentTokenHash) {
      await db.query('DELETE FROM user_sessions WHERE user_id = ? AND token_hash != ?', [userId, currentTokenHash]);
    } else {
      await db.query('DELETE FROM user_sessions WHERE user_id = ?', [userId]);
    }

    res.status(200).json({ message: 'Đổi mật khẩu thành công!' });
  } catch (error) {
    console.error('Lỗi xác nhận đổi mật khẩu:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật mật khẩu!' });
  }
};

// Lấy danh sách các phiên đăng nhập
exports.getUserSessions = async (req, res) => {
  const userId = req.user.id;
  
  // Xác định hash token hiện tại
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  const currentTokenHash = token ? crypto.createHash('sha256').update(token).digest('hex') : null;

  try {
    const [sessions] = await db.query(
      `SELECT id, device, location, ip_address, created_at, last_active_at, token_hash
       FROM user_sessions 
       WHERE user_id = ? AND is_active = 1
       ORDER BY last_active_at DESC`,
      [userId]
    );

    const formatted = sessions.map(s => ({
      id: s.id,
      device: s.device,
      location: s.location,
      time: s.token_hash === currentTokenHash ? 'Hiện tại' : new Date(s.last_active_at).toLocaleString('vi-VN'),
      current: s.token_hash === currentTokenHash
    }));

    res.status(200).json(formatted);
  } catch (error) {
    console.error('Lỗi lấy danh sách session:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy danh sách phiên đăng nhập!' });
  }
};

// Xóa phiên đăng nhập (Đăng xuất từ xa)
exports.deleteUserSession = async (req, res) => {
  const { sessionId } = req.params;
  const userId = req.user.id;

  try {
    // Lấy thông tin session
    const [rows] = await db.query('SELECT * FROM user_sessions WHERE id = ? AND user_id = ?', [sessionId, userId]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy phiên đăng nhập này!' });
    }

    // Xoá session
    await db.query('DELETE FROM user_sessions WHERE id = ?', [sessionId]);

    res.status(200).json({ message: 'Đăng xuất phiên làm việc thành công!' });
  } catch (error) {
    console.error('Lỗi xoá session:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi xóa phiên làm việc!' });
  }
};

// Gửi yêu cầu tạm khóa tài khoản đến Admin
exports.requestDeactivate = async (req, res) => {
  const { reason } = req.body;
  const userId = req.user.id;

  if (!reason) {
    return res.status(400).json({ message: 'Vui lòng cung cấp lý do tạm khóa tài khoản!' });
  }

  try {
    // Lấy thông tin user
    const [users] = await db.query('SELECT id, full_name, email FROM users WHERE id = ?', [userId]);
    if (users.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy thông tin người dùng!' });
    }
    const user = users[0];

    // Tạo bản ghi trong deactivation_requests
    await db.query(
      'INSERT INTO deactivation_requests (user_id, reason, status) VALUES (?, ?, ?)',
      [userId, reason, 'pending']
    );

    // Gửi email báo cho Admin
    await mailer.sendDeactivationAlertEmail(user, reason);

    // Thêm một thông báo hệ thống cho các Admin khác
    const [admins] = await db.query("SELECT id FROM users WHERE role = 'admin'");
    for (const admin of admins) {
      await db.query(
        `INSERT INTO notifications (user_id, type, title, message) 
         VALUES (?, 'system', 'Yêu cầu khóa tài khoản mới', ?)`,
        [admin.id, `Người dùng ${user.full_name} (${user.email}) đã gửi yêu cầu tạm khóa tài khoản với lý do: ${reason}`]
      );
    }

    res.status(200).json({ message: 'Gửi yêu cầu tạm khóa tài khoản đến quản trị viên thành công!' });
  } catch (error) {
    console.error('Lỗi gửi yêu cầu tạm khóa:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi gửi yêu cầu khóa tài khoản!' });
  }
};

// Admin: Lấy danh sách yêu cầu tạm khóa
exports.getDeactivationRequestsAdmin = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT dr.id, dr.reason, dr.status, dr.created_at, u.full_name, u.email
      FROM deactivation_requests dr
      JOIN users u ON dr.user_id = u.id
      ORDER BY dr.created_at DESC
    `);

    const formatted = rows.map(r => ({
      id: r.id,
      name: r.full_name,
      email: r.email,
      reason: r.reason,
      status: r.status === 'pending' ? 'Chờ duyệt' : r.status === 'approved' ? 'Đã duyệt' : 'Đã từ chối',
      date: new Date(r.created_at).toLocaleString('vi-VN')
    }));

    res.status(200).json(formatted);
  } catch (error) {
    console.error('Lỗi lấy danh sách yêu cầu tạm khóa:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy danh sách yêu cầu!' });
  }
};

// Admin: Phê duyệt/Từ chối yêu cầu tạm khóa
exports.handleDeactivationRequestAdmin = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'approved' | 'rejected'

  if (!status || (status !== 'approved' && status !== 'rejected')) {
    return res.status(400).json({ message: 'Trạng thái xử lý không hợp lệ!' });
  }

  try {
    // Tìm yêu cầu
    const [requests] = await db.query('SELECT * FROM deactivation_requests WHERE id = ?', [id]);
    if (requests.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy yêu cầu khóa tài khoản này!' });
    }

    const request = requests[0];

    // Cập nhật trạng thái yêu cầu
    await db.query('UPDATE deactivation_requests SET status = ? WHERE id = ?', [status, id]);

    if (status === 'approved') {
      // Khóa tài khoản người dùng
      await db.query("UPDATE users SET status = 'blocked' WHERE id = ?", [request.user_id]);
      
      // Xoá tất cả sessions của user này để họ văng ra ngoài ngay lập tức
      await db.query('DELETE FROM user_sessions WHERE user_id = ?', [request.user_id]);
    }

    res.status(200).json({ message: `Đã ${status === 'approved' ? 'Phê duyệt' : 'Từ chối'} yêu cầu khóa tài khoản!` });
  } catch (error) {
    console.error('Lỗi xử lý yêu cầu tạm khóa:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi xử lý yêu cầu!' });
  }
};

