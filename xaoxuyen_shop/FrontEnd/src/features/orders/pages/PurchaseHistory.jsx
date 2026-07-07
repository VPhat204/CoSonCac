import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../../components/Sidebar';
import { usePurchaseHistory } from '../hooks/usePurchaseHistory';

export default function PurchaseHistory() {
  const {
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
  } = usePurchaseHistory();

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-on-surface font-body-md flex items-center justify-center">
        <p className="font-headline-md text-primary">Đang tải lịch sử đơn hàng...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Sidebar */}
          <Sidebar />

          {/* Order History Content */}
          <div className="lg:col-span-9">
            <header className="mb-8">
              <h1 className="font-headline-lg text-headline-lg text-primary mb-2">Lịch Sử Đơn Hàng</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">Theo dõi và quản lý các đơn đặt hàng thủ công của bạn.</p>
            </header>

            {/* Status Tabs Filter */}
            <div className="flex border-b border-outline mb-8 overflow-x-auto scrollbar-none gap-2">
              {[
                { id: 'pending', label: 'Đang xử lý' },
                { id: 'shipping', label: 'Đang giao' },
                { id: 'completed', label: 'Đã nhận' },
                { id: 'cancelled', label: 'Hủy đơn' },
                { id: 'all', label: 'Tất cả' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-3 font-label-md text-label-md uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-primary text-primary font-bold bg-surface-container-low'
                      : 'border-transparent text-on-surface-variant hover:text-primary hover:border-outline/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {orders.length === 0 ? (
              <div className="border border-outline bg-surface-container-lowest p-12 text-center">
                <span className="material-symbols-outlined text-5xl text-outline/50 mb-4 block">receipt_long</span>
                <p className="font-headline-md text-headline-md text-primary">Bạn chưa có đơn hàng nào</p>
                <p className="text-on-surface-variant mt-2 mb-8">Hãy thực hiện đơn hàng đầu tiên của bạn tại Hồn Việt Phục Trang.</p>
                <Link to="/costumes" className="btn-primary inline-block px-8 py-4 font-label-md text-label-md uppercase tracking-widest">
                  Quay lại mua sắm
                </Link>
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="border border-outline bg-surface-container-lowest p-12 text-center">
                <span className="material-symbols-outlined text-5xl text-outline/50 mb-4 block">receipt_long</span>
                <p className="font-headline-md text-headline-md text-primary">Không tìm thấy đơn hàng</p>
                <p className="text-on-surface-variant mt-2 mb-8">Không có đơn hàng nào của bạn thuộc trạng thái này.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredOrders.map((order) => {
                  const statusInfo = getStatusInfo(order.order_status);
                  return (
                    <div key={order.id} className="border border-outline bg-surface-container-lowest overflow-hidden">
                      <div className="bg-surface-container-highest/50 px-6 py-4 border-b border-outline flex flex-wrap justify-between items-center gap-4">
                        <div className="flex gap-8 flex-wrap">
                          <div>
                            <p className="text-on-surface-variant font-label-md text-[10px] uppercase tracking-widest">Mã Đơn Hàng</p>
                            <p className="font-bold text-primary font-body-md text-body-md">#{order.order_code}</p>
                          </div>
                          <div>
                            <p className="text-on-surface-variant font-label-md text-[10px] uppercase tracking-widest">Ngày Đặt</p>
                            <p className="font-body-md text-body-md">{new Date(order.created_at).toLocaleDateString('vi-VN')}</p>
                          </div>
                          <div>
                            <p className="text-on-surface-variant font-label-md text-[10px] uppercase tracking-widest">Tổng Tiền</p>
                            <p className="font-bold text-secondary font-body-md text-body-md">{parseFloat(order.total_amount).toLocaleString('vi-VN')}₫</p>
                          </div>
                        </div>
                        <div className={`flex items-center gap-2 px-3 py-1 font-label-md text-label-md ${statusInfo.classes}`}>
                          <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                            {statusInfo.icon}
                          </span>
                          {statusInfo.label}
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        {order.items && order.items.map((item) => (
                          <div key={item.id} className="flex gap-4 items-center">
                            <div className="w-20 h-20 bg-cover bg-center border border-outline flex-shrink-0">
                              <img className="w-full h-full object-cover" src={getImageUrl(item.product_image)} alt={item.product_name} />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-headline-md text-headline-md text-on-surface text-base">{item.product_name}</h4>
                              <p className="text-on-surface-variant text-body-md text-sm">
                                {item.material && `Chất liệu: ${item.material} | `}{item.size && `Cỡ: ${item.size} | `}Số lượng: {item.quantity}
                              </p>
                            </div>
                            <span className="font-headline-md text-primary font-bold">{(parseFloat(item.price) * item.quantity).toLocaleString('vi-VN')}₫</span>
                          </div>
                        ))}

                        <div className="flex flex-wrap gap-4 pt-4 border-t border-outline items-center w-full">
                          <button 
                            onClick={() => {
                              setSelectedOrderDetails(order);
                              setShowDetailsModal(true);
                            }}
                            className="bg-primary text-on-primary px-6 py-2 font-label-md text-label-md hover:opacity-90 transition-opacity"
                          >
                            Xem Chi Tiết
                          </button>
                          
                          <button 
                            onClick={() => {
                              setSupportingOrder(order);
                              setShowSupportModal(true);
                            }}
                            className="border border-outline px-6 py-2 font-label-md text-label-md hover:bg-surface-container-high transition-colors"
                          >
                            Yêu Cầu Hỗ Trợ
                          </button>

                          {(order.order_status === 'pending' || order.order_status === 'confirmed') && (
                            <button 
                              onClick={() => {
                                setCancellingOrder(order);
                                setShowCancelModal(true);
                              }}
                              className="border border-error text-error px-6 py-2 font-label-md text-label-md hover:bg-error/10 transition-colors md:ml-auto"
                            >
                              Hủy Đơn
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {orders.length > 0 && (
              <div className="mt-12 flex justify-center items-center gap-4">
                <button className="w-10 h-10 flex items-center justify-center border border-outline hover:bg-surface-container-high">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <span className="font-label-md text-label-md px-4">Trang 1 / 1</span>
                <button className="w-10 h-10 flex items-center justify-center border border-outline hover:bg-surface-container-high">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Cancel Order Modal */}
      {showCancelModal && cancellingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080a]/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-outline bg-surface p-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-outline pb-3 mb-4">
              <h3 className="font-headline-md text-headline-md text-error flex items-center gap-2">
                <span className="material-symbols-outlined">cancel</span>
                Hủy Đơn Hàng #{cancellingOrder.order_code}
              </h3>
              <button 
                onClick={() => {
                  setShowCancelModal(false);
                  setCancellingOrder(null);
                  setCustomReason('');
                }}
                className="text-on-surface-variant hover:text-primary transition"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleCancelOrderSubmit} className="space-y-4">
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Vui lòng chọn lý do hủy đơn hàng này. Quyết định hủy đơn là không thể hoàn tác.
              </p>
              
              <div className="space-y-2.5">
                {[
                  'Tôi muốn thay đổi kích thước/màu sắc hoặc sản phẩm khác',
                  'Đơn đặt hàng bị trùng lặp',
                  'Thời gian chế tác/chờ đợi quá lâu',
                  'Tôi không có nhu cầu mua nữa',
                  'Khác'
                ].map((reasonOption) => (
                  <label key={reasonOption} className="flex items-center gap-3 cursor-pointer p-2.5 rounded-lg border border-outline/30 hover:bg-surface-container transition">
                    <input
                      type="radio"
                      name="cancelReason"
                      value={reasonOption}
                      checked={cancelReason === reasonOption}
                      onChange={(e) => setCancelReason(e.target.value)}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-on-surface font-medium">{reasonOption}</span>
                  </label>
                ))}
              </div>

              {cancelReason === 'Khác' && (
                <div className="space-y-1.5 mt-2">
                  <label className="text-xs font-bold text-on-surface-variant" htmlFor="custom-reason">Lý do cụ thể</label>
                  <textarea
                    id="custom-reason"
                    required
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    rows={3}
                    placeholder="Vui lòng cho chúng tôi biết lý do chi tiết..."
                    className="w-full bg-transparent border border-outline focus:ring-1 focus:ring-primary p-2.5 text-sm"
                  />
                </div>
              )}

              <div className="flex gap-3 justify-end pt-4 border-t border-outline">
                <button
                  type="button"
                  onClick={() => {
                    setShowCancelModal(false);
                    setCancellingOrder(null);
                    setCustomReason('');
                  }}
                  className="px-5 py-2.5 border border-outline hover:bg-surface-container transition text-sm font-label-md"
                >
                  Quay lại
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-error text-white hover:bg-error/90 transition text-sm font-label-md"
                >
                  Xác nhận hủy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {showDetailsModal && selectedOrderDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080a]/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl border border-outline bg-surface p-6 shadow-2xl my-8">
            <div className="flex justify-between items-center border-b border-outline pb-3 mb-4">
              <h3 className="font-headline-md text-headline-md text-primary flex items-center gap-2">
                <span className="material-symbols-outlined">receipt_long</span>
                Chi Tiết Đơn Hàng #{selectedOrderDetails.order_code}
              </h3>
              <button 
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedOrderDetails(null);
                }}
                className="text-on-surface-variant hover:text-primary transition"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-6 text-sm">
              {/* Order Status Section */}
              <div className="grid grid-cols-2 gap-4 bg-surface-container p-4 rounded-xl border border-outline/30">
                <div>
                  <span className="text-xs text-on-surface-variant font-label-md">Trạng thái đơn hàng</span>
                  <p className="font-bold mt-1 text-primary">
                    {selectedOrderDetails.order_status === 'pending' && 'Chờ xử lý'}
                    {selectedOrderDetails.order_status === 'confirmed' && 'Đang xử lý / Chế tác'}
                    {selectedOrderDetails.order_status === 'shipping' && 'Đang vận chuyển'}
                    {selectedOrderDetails.order_status === 'completed' && 'Đã hoàn thành'}
                    {selectedOrderDetails.order_status === 'cancelled' && 'Đã hủy đơn'}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-on-surface-variant font-label-md">Trạng thái thanh toán</span>
                  <p className="font-bold mt-1 text-secondary">
                    {selectedOrderDetails.payment_status === 'paid' ? 'Đã thanh toán' : selectedOrderDetails.payment_status === 'failed' ? 'Thanh toán lỗi' : 'Chưa thanh toán'}
                  </p>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-secondary">Thông tin giao hàng</h4>
                <div className="border border-outline/30 rounded-xl p-4 space-y-2 bg-surface-container-low">
                  <p><strong className="text-on-surface-variant">Người nhận:</strong> {selectedOrderDetails.receiver_name}</p>
                  <p><strong className="text-on-surface-variant">Số điện thoại:</strong> {selectedOrderDetails.receiver_phone}</p>
                  <p><strong className="text-on-surface-variant">Địa chỉ:</strong> {selectedOrderDetails.receiver_address}</p>
                  <p><strong className="text-on-surface-variant">Phương thức thanh toán:</strong> {selectedOrderDetails.payment_method === 'bank' ? 'Chuyển khoản ngân hàng' : 'Thanh toán khi nhận hàng (COD)'}</p>
                  {selectedOrderDetails.note && (
                    <p className="italic text-on-surface-variant bg-surface/50 p-2.5 border-l-2 border-primary mt-2">
                      <strong>Ghi chú:</strong> {selectedOrderDetails.note}
                    </p>
                  )}
                </div>
              </div>

              {/* Products List */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-secondary">Danh sách sản phẩm</h4>
                <div className="border border-outline/30 rounded-xl divide-y divide-outline/20 overflow-hidden">
                  {selectedOrderDetails.items && selectedOrderDetails.items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center p-4 bg-surface-container-lowest">
                      <div className="w-14 h-14 bg-cover bg-center border border-outline flex-shrink-0">
                        <img className="w-full h-full object-cover" src={getImageUrl(item.product_image)} alt={item.product_name} />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-bold text-on-surface">{item.product_name}</h5>
                        <p className="text-xs text-on-surface-variant mt-0.5">
                          {item.material && `Chất liệu: ${item.material} | `}{item.size && `Cỡ: ${item.size} | `}Số lượng: {item.quantity} × {parseFloat(item.price).toLocaleString('vi-VN')}₫
                        </p>
                      </div>
                      <span className="font-bold text-primary">{(parseFloat(item.price) * item.quantity).toLocaleString('vi-VN')}₫</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Section */}
              <div className="flex justify-between items-center pt-4 border-t border-outline text-base">
                <span className="font-bold text-on-surface">Tổng cộng:</span>
                <span className="font-display-lg text-lg text-primary font-bold">
                  {parseFloat(selectedOrderDetails.total_amount).toLocaleString('vi-VN')}₫
                </span>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-outline mt-6">
              <button
                type="button"
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedOrderDetails(null);
                }}
                className="px-6 py-2 bg-inverse-surface text-secondary-fixed hover:opacity-90 transition text-sm font-label-md uppercase tracking-wider"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Support Request Modal */}
      {showSupportModal && supportingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080a]/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-outline bg-surface p-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-outline pb-3 mb-4">
              <h3 className="font-headline-md text-headline-md text-primary flex items-center gap-2">
                <span className="material-symbols-outlined">help</span>
                Yêu Cầu Hỗ Trợ Đơn #{supportingOrder.order_code}
              </h3>
              <button 
                onClick={() => {
                  setShowSupportModal(false);
                  setSupportingOrder(null);
                  setSupportMessage('');
                }}
                className="text-on-surface-variant hover:text-primary transition"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSupportSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface-variant" htmlFor="support-message">Nội dung cần hỗ trợ</label>
                <textarea
                  id="support-message"
                  required
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  rows={4}
                  placeholder="Vui lòng điền chi tiết thắc mắc về đơn đặt may, thời gian hoàn thiện hoặc yêu cầu đổi trả của bạn..."
                  className="w-full bg-transparent border border-outline focus:ring-1 focus:ring-primary p-2.5 text-sm"
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-outline">
                <button
                  type="button"
                  onClick={() => {
                    setShowSupportModal(false);
                    setSupportingOrder(null);
                    setSupportMessage('');
                  }}
                  className="px-5 py-2.5 border border-outline hover:bg-surface-container transition text-sm font-label-md"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={submittingSupport}
                  className="px-5 py-2.5 bg-primary text-on-primary hover:opacity-90 disabled:opacity-50 transition text-sm font-label-md"
                >
                  {submittingSupport ? 'Đang gửi...' : 'Gửi yêu cầu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}