import React, { useState, useEffect } from 'react';
import message from '../../../utils/message';
import { adminService } from '../services/admin.service';

export default function SystemSettingsY() {
  const [storeName, setStoreName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  
  const [momoActive, setMomoActive] = useState(false);
  const [vnpayActive, setVnpayActive] = useState(false);
  const [bankName, setBankName] = useState('');
  const [bankNumber, setBankNumber] = useState('');
  const [bankOwner, setBankOwner] = useState('');

  async function loadSettings() {
    try {
      const data = await adminService.getSystemSettings();
      setStoreName(data.store_name || '');
      setPhone(data.phone || '');
      setEmail(data.email || '');
      setAddress(data.address || '');
      
      setBankName(data.bank_name || '');
      setBankNumber(data.account_number || '');
      setBankOwner(data.account_holder || '');
      setMomoActive(!!data.momo_enabled);
      setVnpayActive(!!data.vnpay_enabled);
    } catch (err) {
      console.error('Không thể lấy cài đặt hệ thống:', err.message);
      message.error('Không thể tải cấu hình hệ thống từ máy chủ.');
    }
  }

  useEffect(() => {
    loadSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        store_name: storeName,
        phone,
        email,
        address,
        bank_name: bankName,
        account_number: bankNumber,
        account_holder: bankOwner,
        momo_enabled: momoActive,
        vnpay_enabled: vnpayActive
      };
      await adminService.updateSystemSettings(payload);
      message.success("Đã lưu các cấu hình tài chính & tích hợp hệ thống!");
    } catch (err) {
      console.error('Không thể cập nhật cấu hình hệ thống:', err.message);
      message.error('Lưu cấu hình thất bại: ' + err.message);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-container-max mx-auto w-full">
      <div>
        <h2 className="font-display-lg text-primary neon-text-cyan text-3xl font-bold">Cài Đặt Nâng Cao</h2>
        <p className="text-on-surface-variant font-body-md text-sm mt-1">
          Cấu hình thanh toán, vận chuyển toàn quốc và tích hợp cổng thanh toán trực tuyến.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main settings column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Store Information */}
            <div className="glass-card p-6 rounded-xl space-y-6">
              <h3 className="font-headline-md text-primary neon-text-cyan border-b border-white/10 pb-2 text-xl">Thông tin Cửa hàng</h3>
              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="block font-label-md text-on-surface-variant text-xs uppercase tracking-wider">Tên nhãn hiệu hiển thị</label>
                  <input
                    type="text"
                    value={storeName}
                    onChange={e => setStoreName(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-white/10 py-2 px-0 font-body-md text-sm focus:ring-0 focus:border-primary text-on-surface"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="block font-label-md text-on-surface-variant text-xs uppercase tracking-wider">Điện thoại</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-white/10 py-2 px-0 font-body-md text-sm focus:ring-0 focus:border-primary text-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="block font-label-md text-on-surface-variant text-xs uppercase tracking-wider">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-white/10 py-2 px-0 font-body-md text-sm focus:ring-0 focus:border-primary text-on-surface"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="block font-label-md text-on-surface-variant text-xs uppercase tracking-wider">Địa chỉ văn phòng / showroom</label>
                  <input
                    type="text"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-white/10 py-2 px-0 font-body-md text-sm focus:ring-0 focus:border-primary text-on-surface"
                  />
                </div>
              </div>
            </div>

            {/* Payment Integration */}
            <div className="glass-card p-6 rounded-xl space-y-6">
              <h3 className="font-headline-md text-primary neon-text-cyan border-b border-white/10 pb-2 text-xl">Thông tin Nhận Thanh Toán</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="block font-label-md text-on-surface-variant text-xs uppercase tracking-wider">Ngân hàng</label>
                    <input
                      type="text"
                      value={bankName}
                      onChange={e => setBankName(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-white/10 py-2 px-0 font-body-md text-sm focus:ring-0 focus:border-primary text-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="block font-label-md text-on-surface-variant text-xs uppercase tracking-wider">Số tài khoản</label>
                    <input
                      type="text"
                      value={bankNumber}
                      onChange={e => setBankNumber(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-white/10 py-2 px-0 font-body-md text-sm focus:ring-0 focus:border-primary text-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="block font-label-md text-on-surface-variant text-xs uppercase tracking-wider">Chủ tài khoản</label>
                    <input
                      type="text"
                      value={bankOwner}
                      onChange={e => setBankOwner(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-white/10 py-2 px-0 font-body-md text-sm focus:ring-0 focus:border-primary text-on-surface"
                    />
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 space-y-4">
                  <h4 className="font-label-md text-xs text-primary uppercase tracking-wider font-bold">Cổng Thanh Toán Trực Tuyến</h4>
                  <div className="flex justify-between items-center py-2">
                    <div>
                      <p className="font-bold text-sm text-on-surface">Ví điện tử MoMo</p>
                      <p className="text-xs text-on-surface-variant">Tự động đối soát giao dịch qua webhook API</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={momoActive}
                        onChange={e => setMomoActive(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <div>
                      <p className="font-bold text-sm text-on-surface">Cổng VNPay</p>
                      <p className="text-xs text-on-surface-variant">Chuyển khoản / Quẹt thẻ ATM nội địa & quốc tế</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={vnpayActive}
                        onChange={e => setVnpayActive(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-4 glass-card p-6 rounded-xl space-y-6">
            <h3 className="font-headline-md text-primary neon-text-cyan border-b border-white/10 pb-2 text-xl">Vận chuyển toàn quốc</h3>
            <div className="space-y-3 font-label-md text-xs text-on-surface-variant">
              <div className="flex justify-between p-3 border border-white/10 bg-[#0f1118]/60">
                <span>Nội thành TP.HCM:</span>
                <span className="font-bold text-primary">30.000 đ</span>
              </div>
              <div className="flex justify-between p-3 border border-white/10 bg-[#0f1118]/60">
                <span>Toàn quốc (Tiêu chuẩn):</span>
                <span className="font-bold text-primary">50.000 đ</span>
              </div>
            </div>
            <button 
              type="button"
              onClick={() => message.warning("Chức năng thêm khu vực giao hàng sẽ được phát triển ở phiên bản kế tiếp.")}
              className="w-full py-2 border border-dashed border-white/10 text-on-surface-variant font-label-md text-xs hover:bg-white/5 transition-colors"
            >
              + Thêm khu vực vận chuyển
            </button>
          </div>
        </div>

        <div className="flex justify-end gap-4 border-t border-white/10 pt-6">
          <button 
            type="submit"
            className="btn-neon px-8 py-3 font-label-md text-xs uppercase tracking-widest rounded-md"
          >
            Lưu cài đặt nâng cao
          </button>
        </div>
      </form>
    </div>
  );
}
