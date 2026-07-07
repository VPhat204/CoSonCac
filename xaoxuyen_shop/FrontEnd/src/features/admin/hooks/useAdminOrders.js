import { useState, useEffect } from 'react';
import { adminService } from '../services/admin.service';
import message from '../../../utils/message';

export function useAdminOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  async function loadOrders() {
    setLoading(true);
    try {
      const list = await adminService.getAdminOrders();
      const normalized = list.map(order => ({
        id: order.id,
        orderCode: order.order_code,
        date: new Date(order.created_at).toLocaleDateString('vi-VN'),
        name: order.receiver_name,
        phone: order.receiver_phone,
        address: order.receiver_address,
        total: parseFloat(order.total_amount),
        subtotal: parseFloat(order.total_amount),
        status: order.order_status,
        notes: order.note,
        items: order.items ? order.items.map(item => ({
          name: item.product_name,
          image: item.product_image ? (item.product_image.startsWith('http') || item.product_image.startsWith('data:') ? item.product_image : `http://localhost:5000/uploads/${item.product_image}`) : null,
          quantity: item.quantity,
          price: parseFloat(item.price)
        })) : []
      }));
      setOrders(normalized);
    } catch (err) {
      console.error('Không thể lấy danh sách đơn hàng quản trị:', err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    let dbStatus = 'pending';
    if (newStatus === 'Chờ xác nhận' || newStatus === 'pending') dbStatus = 'pending';
    else if (newStatus === 'Đang chuẩn bị' || newStatus === 'confirmed') dbStatus = 'confirmed';
    else if (newStatus === 'Đang vận chuyển' || newStatus === 'shipping') dbStatus = 'shipping';
    else if (newStatus === 'Hoàn tất' || newStatus === 'completed') dbStatus = 'completed';
    else if (newStatus === 'Đã hủy' || newStatus === 'cancelled') dbStatus = 'cancelled';

    try {
      await adminService.updateOrderStatus(orderId, dbStatus);
      message.success('Cập nhật trạng thái đơn hàng thành công!');
      loadOrders();
    } catch (err) {
      console.error('Không thể cập nhật trạng thái đơn hàng:', err.message);
      message.error('Cập nhật trạng thái đơn hàng thất bại: ' + err.message);
    }
  };

  const sendOrderEmailNotification = async (orderId) => {
    try {
      await adminService.sendOrderEmail(orderId);
      message.success('Đã gửi email thông báo trạng thái đơn hàng tới khách hàng!');
    } catch (err) {
      console.error('Không thể gửi email thông báo đơn hàng:', err.message);
      message.error('Gửi email thông báo thất bại: ' + err.message);
    }
  };

  return {
    orders,
    selectedOrder,
    setSelectedOrder,
    showModal,
    setShowModal,
    loading,
    filter,
    setFilter,
    loadOrders,
    updateStatus,
    sendOrderEmailNotification
  };
}
