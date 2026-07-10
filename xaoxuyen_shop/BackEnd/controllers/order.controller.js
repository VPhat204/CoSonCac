const db = require('../config/db');
const mailer = require('../utils/mailer');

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

    // Gửi thông báo cho Admin dựa trên cấu hình (tab Thông báo)
    try {
      const [settingsRows] = await connection.query(
        "SELECT setting_key, setting_value FROM system_settings WHERE setting_key IN ('new_order_email', 'low_stock_email', 'browser_push', 'email')"
      );
      const settings = {};
      settingsRows.forEach(r => {
        settings[r.setting_key] = r.setting_value;
      });

      const newOrderEmailEnabled = settings['new_order_email'] === '1';
      const lowStockEmailEnabled = settings['low_stock_email'] === '1';
      const browserPushEnabled = settings['browser_push'] === '1';
      const adminEmail = settings['email'] || 'lienhe@cophongcac.vn';

      // 1. Gửi email thông báo đơn hàng mới cho Admin
      if (newOrderEmailEnabled) {
        await mailer.sendNewOrderAdminEmail(
          adminEmail, 
          { order_code: generatedCode, receiver_name: receiverName, receiver_phone: receiverPhone, receiver_address: receiverAddress, total_amount: totalAmount, payment_method: paymentMethod },
          items
        );
      }

      // 2. Gửi thông báo đẩy hệ thống (insert database notification cho toàn bộ Admin)
      if (browserPushEnabled) {
        const [admins] = await connection.query("SELECT id FROM users WHERE role = 'admin'");
        for (const admin of admins) {
          await connection.query(
            `INSERT INTO notifications (user_id, type, title, message, is_read) 
             VALUES (?, 'system', ?, ?, 0)`,
            [
              admin.id,
              'Đơn hàng mới cần duyệt',
              `Có đơn hàng mới #${generatedCode} được tạo bởi khách hàng ${receiverName} trị giá ${totalAmount.toLocaleString('vi-VN')}đ.`
            ]
          );
        }
      }

      // 3. Cảnh báo tồn kho thấp cho sản phẩm đặt mua
      if (lowStockEmailEnabled) {
        const productIds = items.map(item => item.productId);
        const [stockRows] = await connection.query(
          `SELECT p.id, p.name, COALESCE(SUM(pv.stock), 0) as total_stock
           FROM products p
           LEFT JOIN product_variants pv ON p.id = pv.product_id
           WHERE p.id IN (?)
           GROUP BY p.id, p.name`,
          [productIds]
        );

        for (const prod of stockRows) {
          if (prod.total_stock < 5) {
            await mailer.sendLowStockAdminEmail(adminEmail, prod);
          }
        }
      }
    } catch (notificationErr) {
      console.error('Lỗi khi gửi thông báo / email cảnh báo cho Admin:', notificationErr.message);
    }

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

    if (orders.length === 0) {
      return res.status(200).json([]);
    }

    const orderIds = orders.map(o => o.id);
    const [items] = await db.query(
      'SELECT * FROM order_items WHERE order_id IN (?)',
      [orderIds]
    );

    // Group items by order_id
    const itemsByOrderId = {};
    for (const item of items) {
      if (!itemsByOrderId[item.order_id]) {
        itemsByOrderId[item.order_id] = [];
      }
      itemsByOrderId[item.order_id].push(item);
    }

    const result = orders.map(order => ({
      ...order,
      items: itemsByOrderId[order.id] || []
    }));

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

    if (orders.length === 0) {
      return res.status(200).json([]);
    }

    const orderIds = orders.map(o => o.id);
    const [items] = await db.query(
      `SELECT oi.*, c.name as category_name 
       FROM order_items oi
       LEFT JOIN products p ON oi.product_id = p.id
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE oi.order_id IN (?)`,
      [orderIds]
    );

    // Group items by order_id
    const itemsByOrderId = {};
    for (const item of items) {
      if (!itemsByOrderId[item.order_id]) {
        itemsByOrderId[item.order_id] = [];
      }
      itemsByOrderId[item.order_id].push({
        ...item,
        category: item.category_name
      });
    }

    const result = orders.map(order => ({
      ...order,
      items: itemsByOrderId[order.id] || []
    }));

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

// Lấy dữ liệu thống kê Admin Dashboard (Admin)
exports.getDashboardStats = async (req, res) => {
  const period = req.query.period || 'week'; // 'week' | 'month' | 'year'
  const offset = parseInt(req.query.offset || '0', 10);

  try {
    let startDate, endDate;
    let chartBuckets = [];
    let dateRangeText = '';

    const formatDateVN = (dateStr) => {
      const [y, m, d] = dateStr.split('-');
      return `${d}/${m}/${y}`;
    };

    if (period === 'week') {
      const today = new Date();
      // Shift today by offset weeks
      today.setDate(today.getDate() + (offset * 7));

      const daysOfWeek = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dateStr = d.toLocaleDateString('en-CA'); // YYYY-MM-DD
        const dayName = daysOfWeek[d.getDay()];
        chartBuckets.push({
          date: dateStr,
          day: `${dayName} (${d.getDate()}/${d.getMonth() + 1})`,
          value: 0
        });
      }
      startDate = chartBuckets[0].date;
      endDate = chartBuckets[6].date;
      dateRangeText = `${formatDateVN(startDate)} - ${formatDateVN(endDate)}`;
    } 
    else if (period === 'month') {
      const today = new Date();
      today.setMonth(today.getMonth() + offset);
      const year = today.getFullYear();
      const month = today.getMonth();

      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);

      const numDays = lastDay.getDate();
      for (let i = 1; i <= numDays; i++) {
        const curDate = new Date(year, month, i);
        const dateStr = curDate.toLocaleDateString('en-CA');
        chartBuckets.push({
          date: dateStr,
          day: `${i}`,
          value: 0
        });
      }
      startDate = chartBuckets[0].date;
      endDate = chartBuckets[numDays - 1].date;
      dateRangeText = `Tháng ${month + 1}/${year}`;
    } 
    else if (period === 'year') {
      const today = new Date();
      const targetYear = today.getFullYear() + offset;

      const months = ['Th.1', 'Th.2', 'Th.3', 'Th.4', 'Th.5', 'Th.6', 'Th.7', 'Th.8', 'Th.9', 'Th.10', 'Th.11', 'Th.12'];
      for (let m = 0; m < 12; m++) {
        const monthStr = `${targetYear}-${String(m + 1).padStart(2, '0')}`;
        chartBuckets.push({
          date: monthStr,
          day: months[m],
          value: 0
        });
      }
      startDate = `${targetYear}-01-01`;
      endDate = `${targetYear}-12-31`;
      dateRangeText = `Năm ${targetYear}`;
    }

    const startDateTime = `${startDate} 00:00:00`;
    const endDateTime = `${endDate} 23:59:59`;

    // 1. Doanh thu trong kỳ
    const [revenueRes] = await db.query(
      "SELECT COALESCE(SUM(total_amount), 0) as total_revenue FROM orders WHERE created_at >= ? AND created_at <= ? AND order_status != 'cancelled'",
      [startDateTime, endDateTime]
    );
    const totalRevenue = parseFloat(revenueRes[0].total_revenue);

    // 2. Tổng sản phẩm (giữ nguyên tổng hiện tại)
    const [productsRes] = await db.query(
      "SELECT COUNT(*) as count FROM products WHERE status = 'active'"
    );
    const totalProducts = productsRes[0].count;

    // 3. Tổng nghệ sĩ/khách hàng hợp tác (giữ nguyên tổng hiện tại)
    const [usersRes] = await db.query(
      "SELECT COUNT(*) as count FROM users WHERE role = 'customer'"
    );
    const totalArtists = usersRes[0].count;

    // 4. Tổng danh mục di sản (giữ nguyên tổng hiện tại)
    const [categoriesRes] = await db.query(
      "SELECT COUNT(*) as count FROM categories"
    );
    const totalCategories = categoriesRes[0].count;

    // 5. Thống kê biểu đồ trong kỳ
    if (period === 'year') {
      const [dbChart] = await db.query(
        `SELECT DATE_FORMAT(created_at, '%Y-%m') as date, COALESCE(SUM(total_amount), 0) as total
         FROM orders
         WHERE created_at >= ? AND created_at <= ? AND order_status != 'cancelled'
         GROUP BY DATE_FORMAT(created_at, '%Y-%m')`,
        [startDateTime, endDateTime]
      );
      dbChart.forEach(row => {
        const match = chartBuckets.find(item => item.date === row.date);
        if (match) {
          match.value = parseFloat(row.total);
        }
      });
    } else {
      const [dbChart] = await db.query(
        `SELECT DATE_FORMAT(created_at, '%Y-%m-%d') as date, COALESCE(SUM(total_amount), 0) as total
         FROM orders
         WHERE created_at >= ? AND created_at <= ? AND order_status != 'cancelled'
         GROUP BY DATE_FORMAT(created_at, '%Y-%m-%d')`,
        [startDateTime, endDateTime]
      );
      dbChart.forEach(row => {
        const match = chartBuckets.find(item => item.date === row.date);
        if (match) {
          match.value = parseFloat(row.total);
        }
      });
    }

    // 6. Phân bố loại hình sản phẩm trong đơn hàng trong kỳ
    const [allCats] = await db.query("SELECT name FROM categories");
    const distributionMap = {};
    allCats.forEach(cat => {
      distributionMap[cat.name.toUpperCase()] = 0;
    });

    const [dbDistribution] = await db.query(
      `SELECT c.name as label, COUNT(oi.id) as count
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       JOIN categories c ON p.category_id = c.id
       JOIN orders o ON oi.order_id = o.id
       WHERE o.created_at >= ? AND o.created_at <= ? AND o.order_status != 'cancelled'
       GROUP BY c.id, c.name`,
      [startDateTime, endDateTime]
    );

    let totalItems = 0;
    dbDistribution.forEach(row => {
      const labelUpper = row.label.toUpperCase();
      distributionMap[labelUpper] = parseInt(row.count);
      totalItems += parseInt(row.count);
    });

    const distribution = Object.keys(distributionMap).map(key => {
      const count = distributionMap[key];
      const percentage = totalItems > 0 ? Math.round((count / totalItems) * 100) : 0;
      return {
        label: key,
        percentage
      };
    });

    // 7. Cảnh báo tồn kho (giữ nguyên tổng hiện tại)
    const [stockWarnings] = await db.query(`
      SELECT p.id, p.name, COALESCE(SUM(pv.stock), 0) as total_stock
      FROM products p
      LEFT JOIN product_variants pv ON p.id = pv.product_id
      GROUP BY p.id, p.name
      HAVING total_stock < 5
      LIMIT 5
    `);

    // 8. Lấy danh sách đơn hàng trong kỳ này để hiển thị trên dashboard và xuất Excel
    const [dbOrders] = await db.query(
      `SELECT o.*, u.full_name as user_name, u.email as user_email 
       FROM orders o
       LEFT JOIN users u ON o.user_id = u.id
       WHERE o.created_at >= ? AND o.created_at <= ?
       ORDER BY o.created_at DESC`,
      [startDateTime, endDateTime]
    );

    let orders = [];
    if (dbOrders.length > 0) {
      const orderIds = dbOrders.map(o => o.id);
      const [items] = await db.query(
        `SELECT oi.*, c.name as category_name 
         FROM order_items oi
         LEFT JOIN products p ON oi.product_id = p.id
         LEFT JOIN categories c ON p.category_id = c.id
         WHERE oi.order_id IN (?)`,
        [orderIds]
      );

      const itemsByOrderId = {};
      for (const item of items) {
        if (!itemsByOrderId[item.order_id]) {
          itemsByOrderId[item.order_id] = [];
        }
        itemsByOrderId[item.order_id].push({
          ...item,
          category: item.category_name
        });
      }

      orders = dbOrders.map(order => ({
        ...order,
        items: itemsByOrderId[order.id] || []
      }));
    }

    res.status(200).json({
      totalRevenue,
      totalProducts,
      totalArtists,
      totalCategories,
      chartData: chartBuckets,
      distribution,
      stockWarnings,
      orders,
      dateRangeText
    });
  } catch (error) {
    console.error('Lỗi khi lấy dữ liệu thống kê Admin Dashboard:', error);
    res.status(500).json({ message: 'Lỗi máy chủ khi lấy dữ liệu thống kê!' });
  }
};
