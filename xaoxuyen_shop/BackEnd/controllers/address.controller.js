const db = require('../config/db');

// Lấy danh sách địa chỉ của user
exports.getAllAddresses = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, receiver_name AS name, receiver_phone AS phone, province, address_detail AS address, label, is_default AS isDefault 
       FROM shipping_addresses 
       WHERE user_id = ? 
       ORDER BY is_default DESC, created_at DESC`,
      [req.user.id]
    );

    // Map tinyint isDefault back to boolean
    const formatted = rows.map(r => ({
      ...r,
      isDefault: r.isDefault === 1
    }));

    res.status(200).json(formatted);
  } catch (error) {
    console.error('Lỗi lấy danh sách địa chỉ:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy danh sách địa chỉ!' });
  }
};

// Thêm địa chỉ mới
exports.createAddress = async (req, res) => {
  const { name, phone, province, address, label, isDefault } = req.body;

  if (!name || !phone || !province || !address) {
    return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ thông tin: Tên, Số điện thoại, Tỉnh/Thành phố, và Địa chỉ chi tiết!' });
  }

  try {
    // Check if user already has addresses
    const [existing] = await db.query(
      'SELECT COUNT(*) AS count FROM shipping_addresses WHERE user_id = ?',
      [req.user.id]
    );
    
    // If it's the first address, it MUST be default
    const forceDefault = existing[0].count === 0 ? 1 : (isDefault ? 1 : 0);

    // If this address is set to default, update other addresses to not default
    if (forceDefault === 1) {
      await db.query('UPDATE shipping_addresses SET is_default = 0 WHERE user_id = ?', [req.user.id]);
    }

    const [result] = await db.query(
      `INSERT INTO shipping_addresses (user_id, receiver_name, receiver_phone, province, address_detail, label, is_default) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, name, phone, province, address, label || 'home', forceDefault]
    );

    res.status(201).json({
      message: 'Thêm địa chỉ mới thành công!',
      addressId: result.insertId,
      isDefault: forceDefault === 1
    });
  } catch (error) {
    console.error('Lỗi thêm địa chỉ:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi thêm địa chỉ!' });
  }
};

// Cập nhật địa chỉ
exports.updateAddress = async (req, res) => {
  const { id } = req.params;
  const { name, phone, province, address, label, isDefault } = req.body;

  if (!name || !phone || !province || !address) {
    return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ thông tin!' });
  }

  try {
    // Check ownership
    const [existing] = await db.query(
      'SELECT id, is_default FROM shipping_addresses WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy địa chỉ hoặc bạn không có quyền sửa!' });
    }

    const currentAddress = existing[0];
    
    // If this address was default, force isDefault to be true (cannot unset default unless setting another one)
    const newDefault = currentAddress.is_default === 1 ? 1 : (isDefault ? 1 : 0);

    if (newDefault === 1) {
      await db.query('UPDATE shipping_addresses SET is_default = 0 WHERE user_id = ?', [req.user.id]);
    }

    await db.query(
      `UPDATE shipping_addresses 
       SET receiver_name = ?, receiver_phone = ?, province = ?, address_detail = ?, label = ?, is_default = ? 
       WHERE id = ? AND user_id = ?`,
      [name, phone, province, address, label || 'home', newDefault, id, req.user.id]
    );

    res.status(200).json({ message: 'Cập nhật địa chỉ thành công!' });
  } catch (error) {
    console.error('Lỗi cập nhật địa chỉ:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật địa chỉ!' });
  }
};

// Xóa địa chỉ
exports.deleteAddress = async (req, res) => {
  const { id } = req.params;

  try {
    // Check ownership and if it is default
    const [existing] = await db.query(
      'SELECT is_default FROM shipping_addresses WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy địa chỉ hoặc bạn không có quyền xóa!' });
    }

    const wasDefault = existing[0].is_default === 1;

    // Delete
    await db.query('DELETE FROM shipping_addresses WHERE id = ? AND user_id = ?', [id, req.user.id]);

    // If it was default, set another address as default if there are any remaining
    if (wasDefault) {
      const [remaining] = await db.query(
        'SELECT id FROM shipping_addresses WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
        [req.user.id]
      );
      if (remaining.length > 0) {
        await db.query('UPDATE shipping_addresses SET is_default = 1 WHERE id = ?', [remaining[0].id]);
      }
    }

    res.status(200).json({ message: 'Xóa địa chỉ thành công!' });
  } catch (error) {
    console.error('Lỗi xóa địa chỉ:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi xóa địa chỉ!' });
  }
};

// Thiết lập mặc định
exports.setDefaultAddress = async (req, res) => {
  const { id } = req.params;

  try {
    const [existing] = await db.query(
      'SELECT id FROM shipping_addresses WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy địa chỉ hoặc bạn không có quyền!' });
    }

    await db.query('UPDATE shipping_addresses SET is_default = 0 WHERE user_id = ?', [req.user.id]);
    await db.query('UPDATE shipping_addresses SET is_default = 1 WHERE id = ? AND user_id = ?', [id, req.user.id]);

    res.status(200).json({ message: 'Đặt địa chỉ mặc định thành công!' });
  } catch (error) {
    console.error('Lỗi thiết lập địa chỉ mặc định:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi đặt địa chỉ mặc định!' });
  }
};
