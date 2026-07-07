const db = require('../config/db');

// Đặt hàng mới
exports.createOrder = async (req, res) => {
  const { 
    receiverName, receiverPhone, receiverAddress, 
    totalAmount, paymentMethod, items, note 
  } = req.body;

  if (!receiverName || !receiverPhone || !receiverAddress || !items || items.length === 0) {
    return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ thông tin giao nhận và sản phẩm thanh toán!' });
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Sinh mã đơn hàng ngẫu nhiên dạng HVPT-XXXX
    const generatedCode = `HVPT-${Math.floor(100000 + Math.random() * 900000)}`;

    // 2. Tạo bản ghi đơn hàng trong bảng orders
    const [orderResult] = await connection.query(
      `INSERT INTO orders (
        user_id, order_code, receiver_name, receiver_phone, receiver_address, 
        total_amount, payment_method, order_status, payment_status, note
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', 'pending', ?)`,
      [req.user.id, generatedCode, receiverName, receiverPhone, receiverAddress, totalAmount, paymentMethod, note || null]
    );

    const orderId = orderResult.insertId;

    // 3. Thêm các chi tiết mặt hàng vào bảng order_items
    for (const item of items) {
      await connection.query(
        `INSERT INTO order_items (order_id, product_id, product_name, product_image, quantity, price, size, material) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [orderId, item.productId, item.productName, item.productImage || null, item.quantity, item.price, item.size || null, item.material || null]
      );

      // Cập nhật số lượng bán ra của sản phẩm
      await connection.query(
        'UPDATE products SET sold = sold + ? WHERE id = ?',
        [item.quantity, item.productId]
      );
    }

    // 4. Tạo thông báo mới cho người dùng
    await connection.query(
      `INSERT INTO notifications (user_id, type, title, message, is_read) 
       VALUES (?, 'order', ?, ?, 0)`,
      [
        req.user.id,
        'Đặt hàng thành công',
        `Đơn hàng mã số ${generatedCode} trị giá ${totalAmount.toLocaleString('vi-VN')}đ đã được khởi tạo thành công và đang chờ xác nhận.`
      ]
    );

    await connection.commit();
    res.status(201).json({
      message: 'Đặt hàng thành công!',
      orderId,
      orderCode: generatedCode
    });
  } catch (error) {
    await connection.rollback();
    console.error('Lỗi tạo đơn hàng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi tạo đơn đặt hàng!' });
  } finally {
    connection.release();
  }
};

// Lấy lịch sử đơn hàng của User hiện tại
exports.getUserOrders = async (req, res) => {
  try {
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    const result = [];
    for (const order of orders) {
      const [items] = await db.query(
        'SELECT * FROM order_items WHERE order_id = ?',
        [order.id]
      );
      result.push({
        ...order,
        items
      });
    }

    res.status(200).json(result);
  } catch (error) {
    console.error('Lỗi lấy đơn hàng người dùng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi truy vấn lịch sử đơn hàng!' });
  }
};

// Lấy toàn bộ đơn hàng (Admin)
exports.getAllOrders = async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT o.*, u.full_name as user_name, u.email as user_email 
       FROM orders o
       LEFT JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );

    const result = [];
    for (const order of orders) {
      const [items] = await db.query(
        'SELECT * FROM order_items WHERE order_id = ?',
        [order.id]
      );
      result.push({
        ...order,
        items
      });
    }

    res.status(200).json(result);
  } catch (error) {
    console.error('Lỗi lấy tất cả đơn hàng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi truy vấn danh sách đơn hàng!' });
  }
};

// Cập nhật trạng thái đơn hàng / thanh toán (Admin)
exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { orderStatus, paymentStatus } = req.body;

  try {
    // Lấy thông tin đơn hàng trước khi update để gửi notification & email
    const [orders] = await db.query(
      `SELECT o.user_id, o.order_code, o.receiver_name, o.receiver_phone, o.receiver_address, o.total_amount, o.payment_method, u.email 
       FROM orders o 
       JOIN users u ON o.user_id = u.id 
       WHERE o.id = ?`, 
      [id]
    );
    if (orders.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy đơn đặt hàng!' });
    }

    const order = orders[0];

    // Cập nhật trạng thái đơn hàng
    await db.query(
      `UPDATE orders 
       SET order_status = COALESCE(?, order_status), 
           payment_status = COALESCE(?, payment_status) 
       WHERE id = ?`,
      [orderStatus, paymentStatus, id]
    );

    // Gửi thông báo tự động cho người dùng khi có sự thay đổi trạng thái
    if (orderStatus) {
      let statusText = '';
      switch (orderStatus) {
        case 'confirmed': statusText = 'đã được xác nhận bởi nghệ nhân trưởng'; break;
        case 'shipping': statusText = 'đang được bàn giao đơn vị vận chuyển'; break;
        case 'completed': statusText = 'đã hoàn thành giao hàng và bàn giao tác phẩm'; break;
        case 'cancelled': statusText = 'đã bị hủy'; break;
        default: statusText = 'đã thay đổi trạng thái';
      }

      await db.query(
        `INSERT INTO notifications (user_id, type, title, message, is_read) 
         VALUES (?, 'order', ?, ?, 0)`,
        [
          order.user_id,
          'Cập nhật trạng thái đơn hàng',
          `Đơn hàng mã số ${order.order_code} của bạn ${statusText}. Kính mời quý khách kiểm tra lịch sử.`
        ]
      );

      // Gửi email thông báo trạng thái mới
      try {
        const mailer = require('../utils/mailer');
        await mailer.sendOrderStatusEmail(order.email, order, orderStatus);
      } catch (mailErr) {
        console.error('Lỗi khi gửi email cập nhật trạng thái tự động:', mailErr.message);
      }
    }

    res.status(200).json({ message: 'Cập nhật trạng thái đơn hàng thành công!' });
  } catch (error) {
    console.error('Lỗi cập nhật trạng thái đơn hàng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật đơn hàng!' });
  }
};

// Hủy đơn hàng (Customer)
exports.cancelOrder = async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body;

  try {
    // 1. Kiểm tra đơn hàng có tồn tại và thuộc về user này hay không
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (orders.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy đơn đặt hàng hoặc bạn không có quyền hủy đơn này!' });
    }

    const order = orders[0];

    // 2. Chỉ cho phép hủy khi ở trạng thái 'pending' hoặc 'confirmed'
    if (order.order_status !== 'pending' && order.order_status !== 'confirmed') {
      return res.status(400).json({ message: 'Đơn hàng đã được vận chuyển hoặc hoàn thành, không thể tự hủy!' });
    }

    // 3. Cập nhật trạng thái thành 'cancelled' và lưu lý do hủy vào cột note
    const newNote = order.note 
      ? `${order.note} | Lý do hủy: ${reason || 'Không có lý do'}`
      : `Lý do hủy: ${reason || 'Không có lý do'}`;

    await db.query(
      "UPDATE orders SET order_status = 'cancelled', note = ? WHERE id = ?",
      [newNote, id]
    );

    // 4. Tạo thông báo mới cho người dùng
    await db.query(
      `INSERT INTO notifications (user_id, type, title, message, is_read) 
       VALUES (?, 'order', ?, ?, 0)`,
      [
        req.user.id,
        'Hủy đơn hàng thành công',
        `Đơn hàng mã số ${order.order_code} đã được hủy thành công. Lý do: ${reason || 'Không có lý do'}.`
      ]
    );

    res.status(200).json({ message: 'Hủy đơn hàng thành công!', orderStatus: 'cancelled' });
  } catch (error) {
    console.error('Lỗi khi hủy đơn hàng:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi hủy đơn hàng!' });
  }
};

// Gửi email thông báo đơn hàng thủ công (Admin)
exports.sendOrderStatusEmailManual = async (req, res) => {
  const { id } = req.params;

  try {
    const [orders] = await db.query(
      `SELECT o.user_id, o.order_code, o.receiver_name, o.receiver_phone, o.receiver_address, o.total_amount, o.payment_method, o.order_status, u.email 
       FROM orders o 
       JOIN users u ON o.user_id = u.id 
       WHERE o.id = ?`, 
      [id]
    );
    if (orders.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy đơn đặt hàng!' });
    }

    const order = orders[0];
    const mailer = require('../utils/mailer');
    await mailer.sendOrderStatusEmail(order.email, order, order.order_status);

    res.status(200).json({ message: 'Gửi email thông báo trạng thái đơn hàng thành công!' });
  } catch (error) {
    console.error('Lỗi khi gửi email thủ công:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi gửi email thông báo!' });
  }
};
