import React from 'react';
import { useAdminOrders } from '../hooks/useAdminOrders';
import message from '../../../utils/message';

export default function OrderManagement() {
  const {
    orders,
    selectedOrder,
    setSelectedOrder,
    showModal,
    setShowModal,
    loading,
    filter,
    setFilter,
    loadOrders,
    updateStatus
  } = useAdminOrders();

  const deleteOrder = (orderId) => {
    message.warning("Xóa đơn hàng hiện tại bị vô hiệu hóa vì lý do lưu trữ tài chính.");
  };

  const openModal = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = '';
  };

  const statusMap = {
    'pending': 'Chờ xác nhận',
    'confirmed': 'Đang chế tác',
    'shipping': 'Đang vận chuyển',
    'completed': 'Hoàn thành',
    'cancelled': 'Đã hủy'
  };

  const getStatusColor = (status) => {
    const colors = {
      'pending': 'bg-secondary-container text-on-secondary-container',
      'confirmed': 'bg-tertiary-container text-on-tertiary-container',
      'shipping': 'bg-primary text-white',
      'completed': 'bg-green-700 text-white',
      'cancelled': 'bg-error text-white'
    };
    return colors[status] || 'bg-surface-container-high text-on-surface-variant';
  };

  const getStatusLabel = (status) => {
    return statusMap[status] || status || 'Chờ xác nhận';
  };

  const countByStatus = (status) => orders.filter(o => o.status === status).length;
  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto">
        {/* Page Title */}
        <div className="mb-10">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Quản Lý Đơn Hàng</h2>
          <p className="font-body-md text-on-surface-variant italic">Theo dõi và tinh chỉnh các đơn hàng trang phục cổ truyền thủ công.</p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-x-8 gap-y-2 mb-8 border-b border-outline-variant">
          <button 
            onClick={() => setFilter('all')}
            className={`pb-4 font-label-md transition-colors ${filter === 'all' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Tất cả ({orders.length})
          </button>
          <button 
            onClick={() => setFilter('pending')}
            className={`pb-4 font-label-md transition-colors ${filter === 'pending' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Chờ xác nhận ({countByStatus('pending')})
          </button>
          <button 
            onClick={() => setFilter('confirmed')}
            className={`pb-4 font-label-md transition-colors ${filter === 'confirmed' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Đang chế tác ({countByStatus('confirmed')})
          </button>
          <button 
            onClick={() => setFilter('shipping')}
            className={`pb-4 font-label-md transition-colors ${filter === 'shipping' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Đang vận chuyển ({countByStatus('shipping')})
          </button>
          <button 
            onClick={() => setFilter('completed')}
            className={`pb-4 font-label-md transition-colors ${filter === 'completed' ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Hoàn tất ({countByStatus('completed')})
          </button>
        </div>

        {/* Order List */}
        {loading ? (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin mb-4 block">sync</span>
            <p className="font-headline-md text-headline-md text-primary">Đang tải danh sách đơn hàng...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 border border-outline bg-surface-container-low">
            <span className="material-symbols-outlined text-4xl text-outline/50 mb-4 block">shopping_bag</span>
            <p className="font-headline-md text-headline-md text-primary">Chưa có đơn hàng nào</p>
            <p className="text-on-surface-variant mt-2">Các đơn hàng sẽ xuất hiện tại đây sau khi được tạo.</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-16 border border-outline bg-surface-container-low">
            <span className="material-symbols-outlined text-4xl text-outline/50 mb-4 block">shopping_bag</span>
            <p className="font-headline-md text-headline-md text-primary">Không có đơn hàng nào ở trạng thái này</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <div 
                key={order.id} 
                className="artisanal-border bg-surface-container-low p-6 flex flex-col lg:flex-row lg:items-center gap-6 group hover:gold-accent transition-colors duration-300"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-surface-variant artisanal-border overflow-hidden">
                  {order.items && order.items[0]?.image ? (
                    <img 
                      src={order.items[0].image} 
                      alt={order.items[0].name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-surface-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-4xl text-outline">style</span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-start mb-2 gap-2">
                    <div>
                      <h4 className="font-headline-md text-headline-md">{order.orderCode}</h4>
                      <p className="font-label-md text-primary uppercase text-xs">Khách hàng: {order.name}</p>
                    </div>
                    <span className={`px-3 py-1 font-label-md text-[12px] uppercase ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div>
                      <p className="text-[12px] text-on-surface-variant uppercase font-label-md">Sản phẩm</p>
                      <p className="font-body-md text-sm">{order.items[0]?.name || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-[12px] text-on-surface-variant uppercase font-label-md">Ngày đặt</p>
                      <p className="font-body-md text-sm">{order.date}</p>
                    </div>
                    <div>
                      <p className="text-[12px] text-on-surface-variant uppercase font-label-md">Tổng tiền</p>
                      <p className="font-body-md text-primary font-bold">{order.total.toLocaleString('vi-VN')}đ</p>
                    </div>
                    <div>
                      <p className="text-[12px] text-on-surface-variant uppercase font-label-md">Thanh toán</p>
                      <p className="font-body-md text-secondary text-sm">{order.payment || 'Đã cọc 50%'}</p>
                    </div>
                  </div>
                  {order.status === 'Đang chế tác' && (
                    <div className="mt-3">
                      <p className="text-[12px] text-on-surface-variant uppercase font-label-md">Tiến độ</p>
                      <div className="w-full bg-outline-variant h-1.5 mt-1">
                        <div className="bg-primary h-full" style={{ width: `${order.progress || 0}%` }}></div>
                      </div>
                    </div>
                  )}
                  {order.status === 'Đang vận chuyển' && order.tracking && (
                    <div className="mt-2">
                      <p className="text-[12px] text-on-surface-variant uppercase font-label-md flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">local_shipping</span>
                        {order.tracking}
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <button 
                    onClick={() => openModal(order)}
                    className="px-6 py-2 bg-primary text-white font-label-md uppercase tracking-wider hover:bg-primary-container transition-colors active:scale-95 duration-150"
                  >
                    Chi tiết
                  </button>
                  <button className="px-6 py-2 border border-primary text-primary font-label-md uppercase tracking-wider hover:bg-primary hover:text-white transition-colors active:scale-95 duration-150">
                    In hóa đơn
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Motif Divider */}
        {filteredOrders.length > 0 && (
          <div className="motif-divider">
            <div className="motif-line"></div>
            <div className="motif-center">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            </div>
            <div className="motif-line"></div>
          </div>
        )}

        {/* Pagination */}
        {filteredOrders.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 py-6">
            <p className="font-body-md text-on-surface-variant text-sm">Hiển thị 1 - {filteredOrders.length} của {filteredOrders.length} đơn hàng</p>
            <div className="flex space-x-2">
              <button className="w-10 h-10 border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all disabled:opacity-30" disabled>
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-10 h-10 border border-primary bg-primary text-white flex items-center justify-center font-bold">1</button>
              <button className="w-10 h-10 border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 z-[60] overflow-y-auto" id="orderModal">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={closeModal}></div>
          <div className="relative min-h-screen flex items-center justify-center p-4">
            <div className="bg-surface artisanal-border max-w-4xl w-full p-8 shadow-2xl relative overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.03] pointer-events-none translate-x-1/4 -translate-y-1/4">
                <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
              </div>
              
              <div className="flex justify-between items-start mb-8 relative">
                <div>
                  <h3 className="font-headline-lg text-headline-lg text-primary">Chi tiết đơn hàng</h3>
                  <p className="font-label-md text-on-surface-variant uppercase tracking-widest mt-1">
                    {selectedOrder.id} | Khách hàng: {selectedOrder.name}
                  </p>
                </div>
                <button className="text-on-surface-variant hover:text-primary transition-colors" onClick={closeModal}>
                  <span className="material-symbols-outlined text-[32px]">close</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                {/* Left Column: Order Items */}
                <div className="md:col-span-2 space-y-6">
                  <h4 className="font-label-md uppercase text-secondary-fixed-dim bg-primary px-3 py-1 inline-block">Sản phẩm yêu cầu</h4>
                  <div className="space-y-4">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-4 artisanal-border bg-white/50">
                        <div className="w-20 h-20 artisanal-border overflow-hidden flex-shrink-0">
                          {item.image ? (
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-surface-container flex items-center justify-center">
                              <span className="material-symbols-outlined text-3xl text-outline">style</span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-headline-md text-[18px]">{item.name}</p>
                          <p className="text-sm text-on-surface-variant italic">Chất liệu: {item.material || 'Lụa cao cấp'}</p>
                          {item.note && <p className="text-sm text-on-surface-variant">Ghi chú: {item.note}</p>}
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{item.price.toLocaleString('vi-VN')}đ</p>
                          <p className="text-sm">SL: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {selectedOrder.items[0]?.note && (
                    <div className="p-6 artisanal-border bg-surface-container-low">
                      <h4 className="font-label-md uppercase mb-4">Ghi chú nghệ nhân</h4>
                      <p className="font-body-md text-on-surface-variant italic">"{selectedOrder.items[0].note}"</p>
                    </div>
                  )}
                </div>

                {/* Right Column: Status & Summary */}
                <div className="space-y-8">
                  <div>
                    <h4 className="font-label-md uppercase mb-4">Trạng thái đơn hàng</h4>
                    <select 
                      className="w-full bg-white border border-outline p-3 font-label-md uppercase text-primary outline-none focus:border-secondary transition-colors"
                      value={selectedOrder.status}
                      onChange={(e) => {
                        updateStatus(selectedOrder.id, e.target.value);
                        setSelectedOrder({ ...selectedOrder, status: e.target.value });
                      }}
                    >
                      <option value="pending">Chờ xác nhận</option>
                      <option value="confirmed">Đang chế tác</option>
                      <option value="shipping">Đang vận chuyển</option>
                      <option value="completed">Hoàn thành</option>
                      <option value="cancelled">Đã hủy</option>
                    </select>
                    <button 
                      onClick={() => {
                        updateStatus(selectedOrder.id, selectedOrder.status);
                        message.success(`Đã cập nhật trạng thái đơn hàng #${selectedOrder.id}`);
                      }}
                      className="w-full mt-4 bg-primary text-white py-3 font-label-md uppercase tracking-wider hover:bg-primary-container transition-colors"
                    >
                      Cập nhật trạng thái
                    </button>
                  </div>

                  <div className="space-y-3 pt-6 border-t border-outline-variant">
                    <div className="flex justify-between font-body-md">
                      <span>Tạm tính:</span>
                      <span>{(selectedOrder.subtotal || selectedOrder.total).toLocaleString('vi-VN')}đ</span>
                    </div>
                    <div className="flex justify-between font-body-md">
                      <span>Vận chuyển:</span>
                      <span>{(selectedOrder.shipping || 0).toLocaleString('vi-VN')}đ</span>
                    </div>
                    <div className="flex justify-between font-body-md">
                      <span>Bảo hiểm cổ vật:</span>
                      <span>{(selectedOrder.insurance || 0).toLocaleString('vi-VN')}đ</span>
                    </div>
                    <div className="flex justify-between font-headline-md text-primary pt-3 border-t border-outline">
                      <span>Tổng thanh toán:</span>
                      <span>{selectedOrder.total.toLocaleString('vi-VN')}đ</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <p className="text-[12px] font-label-md text-on-surface-variant uppercase mb-2">Thông tin giao nhận</p>
                    <p className="text-sm">{selectedOrder.address}</p>
                    <p className="text-sm mt-1">SĐT: {selectedOrder.phone}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-outline flex flex-wrap justify-end gap-4">
                <button className="px-8 py-3 border border-primary text-primary font-label-md uppercase tracking-wider hover:bg-primary hover:text-white transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined">print</span> In hóa đơn
                </button>
                <button className="px-8 py-3 bg-tertiary text-white font-label-md uppercase tracking-wider hover:bg-black transition-all">
                  Gửi mail thông báo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white shadow-xl flex items-center justify-center hover:rotate-90 transition-transform duration-300 z-30">
        <span className="material-symbols-outlined text-[32px]">add</span>
      </button>
    </div>
  );
}