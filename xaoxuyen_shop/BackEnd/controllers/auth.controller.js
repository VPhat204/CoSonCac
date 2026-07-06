const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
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

    res.status(201).json({
      message: 'Đăng ký tài khoản thành công!',
      userId: result.insertId
    });
  } catch (error) {
    console.error('Lỗi khi đăng ký:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi xử lý đăng ký!' });
  }
};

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

    // Tạo JWT Token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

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
