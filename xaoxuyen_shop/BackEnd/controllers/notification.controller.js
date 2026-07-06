const db = require('../config/db');

// Lấy danh sách thông báo của User
exports.getUserNotifications = async (req, res) => {
  try {
    const [notifications] = await db.query(
      'SELECT id, type, title, message, is_read, created_at FROM notifications WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    res.status(200).json(notifications);
  } catch (error) {
    console.error('Lỗi lấy thông báo:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi truy vấn danh sách thông báo!' });
  }
};

// Đánh dấu thông báo đã đọc
exports.markAsRead = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query(
      'UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Không tìm thấy thông báo hoặc bạn không sở hữu thông báo này!' });
    }

    res.status(200).json({ message: 'Đã đánh dấu thông báo là đã đọc!' });
  } catch (error) {
    console.error('Lỗi đánh dấu đã đọc:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật trạng thái đọc thông báo!' });
  }
};

// Tạo thông báo mới (Admin hoặc Hệ thống tự động)
exports.createNotification = async (req, res) => {
  const { userId, type, title, message } = req.body;

  if (!userId || !title || !message) {
    return res.status(400).json({ message: 'Vui lòng điền đầy đủ Người nhận, Tiêu đề và Nội dung thông báo!' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO notifications (user_id, type, title, message, is_read) VALUES (?, ?, ?, ?, 0)',
      [userId, type || 'system', title, message]
    );

    res.status(201).json({
      message: 'Tạo thông báo thành công!',
      notificationId: result.insertId
    });
  } catch (error) {
    console.error('Lỗi tạo thông báo mới:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lưu thông báo mới!' });
  }
};
