import { useState, useEffect } from 'react';
import { useOrders } from '../context/OrdersContext';
import message from '../../../utils/message';

export function usePurchaseHistory() {
  const { orders, loading, cancelOrder, fetchOrders } = useOrders();

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);
  const [activeTab, setActiveTab] = useState('pending');

  // Modal states
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancellingOrder, setCancellingOrder] = useState(null);
  const [cancelReason, setCancelReason] = useState('Tôi muốn thay đổi kích thước/màu sắc hoặc sản phẩm khác');
  const [customReason, setCustomReason] = useState('');

  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);

  const [showSupportModal, setShowSupportModal] = useState(false);
  const [supportingOrder, setSupportingOrder] = useState(null);
  const [supportMessage, setSupportMessage] = useState('');
  const [submittingSupport, setSubmittingSupport] = useState(false);

  const handleCancelOrderSubmit = async (e) => {
    e.preventDefault();
    if (!cancellingOrder) return;
    
    const reason = cancelReason === 'Khác' ? customReason : cancelReason;
    if (cancelReason === 'Khác' && !customReason.trim()) {
      message.warning('Vui lòng nhập lý do hủy đơn hàng.');
      return;
    }

    try {
      const response = await cancelOrder(cancellingOrder.id, reason);
      message.success(response.message || 'Đã hủy đơn hàng thành công!');
      setShowCancelModal(false);
      setCancellingOrder(null);
      setCustomReason('');
    } catch (err) {
      console.error(err);
      message.error(err.message || 'Không thể hủy đơn hàng vào lúc này.');
    }
  };

  const handleSupportSubmit = async (e) => {
    e.preventDefault();
    if (!supportingOrder || !supportMessage.trim()) {
      message.warning('Vui lòng nhập nội dung cần hỗ trợ.');
      return;
    }

    setSubmittingSupport(true);
    // Simulate support sending
    setTimeout(() => {
      message.success('Gửi yêu cầu hỗ trợ thành công! Đội ngũ Hồn Việt Phục Trang sẽ liên hệ lại với quý khách sớm nhất.');
      setShowSupportModal(false);
      setSupportingOrder(null);
      setSupportMessage('');
      setSubmittingSupport(false);
    }, 800);
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return {
          label: 'Chờ xử lý',
          classes: 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400',
          icon: 'pending'
        };
      case 'confirmed':
        return {
          label: 'Đang xử lý / Chế tác',
          classes: 'bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400',
          icon: 'construction'
        };
      case 'shipping':
        return {
          label: 'Đang vận chuyển',
          classes: 'bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400',
          icon: 'local_shipping'
        };
      case 'completed':
        return {
          label: 'Đã hoàn thành',
          classes: 'bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400',
          icon: 'check_circle'
        };
      case 'cancelled':
        return {
          label: 'Đã hủy đơn',
          classes: 'bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400',
          icon: 'cancel'
        };
      default:
        return {
          label: status,
          classes: 'bg-outline/10 border border-outline/20 text-on-surface-variant',
          icon: 'help'
        };
    }
  };

  const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    return `http://localhost:5000/uploads/${url}`;
  };

  const filteredOrders = orders.filter((order) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return order.order_status === 'pending' || order.order_status === 'confirmed';
    if (activeTab === 'shipping') return order.order_status === 'shipping';
    if (activeTab === 'completed') return order.order_status === 'completed';
    if (activeTab === 'cancelled') return order.order_status === 'cancelled';
    return true;
  });

  return {
    orders,
    loading,
    activeTab,
    setActiveTab,
    filteredOrders,
    showCancelModal,
    setShowCancelModal,
    cancellingOrder,
    setCancellingOrder,
    cancelReason,
    setCancelReason,
    customReason,
    setCustomReason,
    showDetailsModal,
    setShowDetailsModal,
    selectedOrderDetails,
    setSelectedOrderDetails,
    showSupportModal,
    setShowSupportModal,
    supportingOrder,
    setSupportingOrder,
    supportMessage,
    setSupportMessage,
    submittingSupport,
    handleCancelOrderSubmit,
    handleSupportSubmit,
    getStatusInfo,
    getImageUrl
  };
}
