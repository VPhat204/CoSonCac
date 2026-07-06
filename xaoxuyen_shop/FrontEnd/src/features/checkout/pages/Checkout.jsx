import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCheckout } from '../hooks/useCheckout';

export default function Checkout() {
  const navigate = useNavigate();
  const {
    cartItems,
    name,
    setName,
    phone,
    setPhone,
    address,
    setAddress,
    notes,
    setNotes,
    paymentMethod,
    setPaymentMethod,
    showSuccessModal,
    setShowSuccessModal,
    orderId,
    subtotal,
    shipping,
    total,
    handlePlaceOrder
  } = useCheckout();

  return (
    <div className="shop-page-container min-h-screen relative">
      {/* Success Confirmation Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-[#07080a]/90 backdrop-blur-md flex items-center justify-center p-6">
          <div className="glass-card max-w-[500px] w-full p-8 text-center rounded-xl relative border border-primary/30">
            <span className="material-symbols-outlined text-6xl text-primary neon-text-cyan mb-4 animate-bounce">check_circle</span>
            <h2 className="font-display-lg text-primary text-2xl font-bold mb-2">ĐẶT HÀNG THÀNH CÔNG</h2>
            <p className="font-label-md text-secondary text-sm mb-4">Mã bảo vật đơn: <span className="font-bold">{orderId}</span></p>
            <p className="text-on-surface-variant text-sm mb-8">
              Cổ Phong Các chân thành cám ơn quý nghệ sĩ. Nghệ nhân phụ trách thêu ráp sẽ liên hệ trực tiếp qua số điện thoại của quý khách để xác nhận số đo phục trang trong thời gian sớm nhất.
            </p>
            <button
              onClick={() => navigate('/profile')}
              className="w-full btn-neon py-3.5 font-label-md text-xs uppercase tracking-widest rounded-md"
            >
              Xem lịch sử đơn hàng
            </button>
          </div>
        </div>
      )}

      <main className="max-w-container-max mx-auto px-margin-desktop py-12 relative w-full">
        <h1 className="font-display-lg text-primary neon-text-cyan text-4xl mb-8">Thanh Toán</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Shipping Form */}
          <form onSubmit={handlePlaceOrder} className="lg:col-span-7 glass-card p-8 rounded-xl space-y-6">
            <h3 className="font-headline-md text-primary neon-text-cyan border-b border-white/10 pb-4 text-xl">Thông tin giao nhận phục trang</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative group flex flex-col gap-1">
                <label className="font-label-md text-xs text-on-surface-variant uppercase tracking-wider group-focus-within:text-primary transition-colors" htmlFor="name">
                  Họ và tên nghệ sĩ / đoàn hát
                </label>
                <input 
                  required
                  id="name" 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Nguyễn Hoàng Nam" 
                  className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 px-0 font-body-md text-sm text-on-surface focus:ring-0 focus:border-primary transition-all"
                />
              </div>

              <div className="relative group flex flex-col gap-1">
                <label className="font-label-md text-xs text-on-surface-variant uppercase tracking-wider group-focus-within:text-primary transition-colors" htmlFor="phone">
                  Số điện thoại liên hệ
                </label>
                <input 
                  required
                  id="phone" 
                  type="tel" 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="0901234567" 
                  className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 px-0 font-body-md text-sm text-on-surface focus:ring-0 focus:border-primary transition-all"
                />
              </div>
            </div>

            <div className="relative group flex flex-col gap-1">
              <label className="font-label-md text-xs text-on-surface-variant uppercase tracking-wider group-focus-within:text-primary transition-colors" htmlFor="address">
                Địa chỉ giao hàng (Số nhà, Ngõ/Đường, Quận/Huyện, Tỉnh/TP)
              </label>
              <input 
                required
                id="address" 
                type="text" 
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Số 12, Ngõ 34, Đường Trần Hưng Đạo, Quận Hoàn Kiếm, Hà Nội" 
                className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 px-0 font-body-md text-sm text-on-surface focus:ring-0 focus:border-primary transition-all"
              />
            </div>

            <div className="relative group flex flex-col gap-1">
              <label className="font-label-md text-xs text-on-surface-variant uppercase tracking-wider group-focus-within:text-primary transition-colors" htmlFor="notes">
                Ghi chú số đo hoặc yêu cầu chế tác đặc biệt (nếu có)
              </label>
              <textarea 
                id="notes" 
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Ví dụ: Cần thêu tay vạt dài thêm 10cm để phục vụ vũ đạo tuồng võ..." 
                rows="3"
                className="w-full bg-transparent border-0 border-b border-white/10 py-2.5 px-0 font-body-md text-sm text-on-surface focus:ring-0 focus:border-primary transition-all"
              />
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h4 className="font-label-md text-xs text-primary uppercase tracking-wider font-bold">PHƯƠNG THỨC THANH TOÁN</h4>
              <div className="space-y-3 font-label-md text-sm text-on-surface">
                <label className="flex items-center gap-3 cursor-pointer group p-3 border border-white/5 bg-white/5 rounded-md hover:border-primary/40 transition-colors">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="bank" 
                    checked={paymentMethod === 'bank'}
                    onChange={() => setPaymentMethod('bank')}
                    className="form-radio text-primary border-outline focus:ring-primary"
                  />
                  <div>
                    <span className="font-bold group-hover:text-primary transition-colors">Chuyển khoản Ngân hàng (Khuyên dùng)</span>
                    <p className="text-xs text-on-surface-variant font-normal">Chuyển khoản trực tiếp tới tài khoản thủ kho nghệ nhân để duyệt thêu sớm.</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group p-3 border border-white/5 bg-white/5 rounded-md hover:border-primary/40 transition-colors">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod" 
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="form-radio text-primary border-outline focus:ring-primary"
                  />
                  <div>
                    <span className="font-bold group-hover:text-primary transition-colors">Thanh toán khi nhận hàng (COD)</span>
                    <p className="text-xs text-on-surface-variant font-normal">Đặt cọc trước 30% giá trị để nghệ nhân bắt đầu ráp vải định phom.</p>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn-neon py-4 font-label-md text-xs uppercase tracking-widest rounded-md mt-6"
            >
              TIẾN HÀNH ĐẶT HÀNG
            </button>
          </form>

          {/* Cart Sidebar Summary */}
          <div className="lg:col-span-5 glass-card p-8 rounded-xl space-y-6">
            <h3 className="font-headline-md text-primary neon-text-cyan border-b border-white/10 pb-4 text-xl">Đơn bảo vật đặt thuê</h3>
            
            {cartItems.length === 0 ? (
              <p className="text-on-surface-variant text-sm text-center">Không có sản phẩm nào trong giỏ hàng</p>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                    <div>
                      <h4 className="font-bold text-on-surface">{item.name}</h4>
                      <p className="text-xs text-on-surface-variant font-label-md">Cỡ: {item.size} x{item.quantity}</p>
                    </div>
                    <span className="text-[#ffe088] font-bold">{(item.price * item.quantity).toLocaleString('vi-VN')}đ</span>
                  </div>
                ))}

                <div className="space-y-2.5 font-label-md text-xs text-on-surface-variant pt-4">
                  <div className="flex justify-between">
                    <span>Tạm tính</span>
                    <span className="text-on-surface font-bold">{subtotal.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phí vận chuyển</span>
                    <span className="text-on-surface font-bold">{shipping.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex justify-between font-headline-md text-base text-primary neon-text-cyan font-bold">
                    <span>Tổng thanh toán</span>
                    <span>{total.toLocaleString('vi-VN')}đ</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
