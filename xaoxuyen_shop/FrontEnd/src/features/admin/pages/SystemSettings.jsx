import React, { useState, useEffect } from 'react';
import message from '../../../utils/message';
import { adminService } from '../services/admin.service';

export default function SystemSettings() {
  // Tab state
  const [activeTab, setActiveTab] = useState('general');
  
  // General settings
  const [storeName, setStoreName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  
  // Payment settings
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  const [momoEnabled, setMomoEnabled] = useState(false);
  const [vnpayEnabled, setVnpayEnabled] = useState(false);
  
  // Notification settings
  const [newOrderEmail, setNewOrderEmail] = useState(false);
  const [lowStockEmail, setLowStockEmail] = useState(false);
  const [newUserEmail, setNewUserEmail] = useState(false);
  const [browserPush, setBrowserPush] = useState(false);

  // Keep a reference to original values for "Cancel changes"
  const [originalSettings, setOriginalSettings] = useState(null);

  async function loadSettings() {
    try {
      const data = await adminService.getSystemSettings();
      setStoreName(data.store_name || '');
      setPhone(data.phone || '');
      setEmail(data.email || '');
      setAddress(data.address || '');
      
      setBankName(data.bank_name || '');
      setAccountNumber(data.account_number || '');
      setAccountHolder(data.account_holder || '');
      setMomoEnabled(!!data.momo_enabled);
      setVnpayEnabled(!!data.vnpay_enabled);
      
      setNewOrderEmail(!!data.new_order_email);
      setLowStockEmail(!!data.low_stock_email);
      setNewUserEmail(!!data.new_user_email);
      setBrowserPush(!!data.browser_push);

      setOriginalSettings(data);
    } catch (err) {
      console.error('Không thể lấy cài đặt hệ thống:', err.message);
      message.error('Không thể tải cấu hình hệ thống từ máy chủ.');
    }
  }

  useEffect(() => {
    loadSettings();
  }, []);

  const handleCancel = () => {
    if (originalSettings) {
      setStoreName(originalSettings.store_name || '');
      setPhone(originalSettings.phone || '');
      setEmail(originalSettings.email || '');
      setAddress(originalSettings.address || '');
      
      setBankName(originalSettings.bank_name || '');
      setAccountNumber(originalSettings.account_number || '');
      setAccountHolder(originalSettings.account_holder || '');
      setMomoEnabled(!!originalSettings.momo_enabled);
      setVnpayEnabled(!!originalSettings.vnpay_enabled);
      
      setNewOrderEmail(!!originalSettings.new_order_email);
      setLowStockEmail(!!originalSettings.low_stock_email);
      setNewUserEmail(!!originalSettings.new_user_email);
      setBrowserPush(!!originalSettings.browser_push);
      message.info('Đã hoàn tác các thay đổi chưa lưu.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        store_name: storeName,
        phone,
        email,
        address,
        bank_name: bankName,
        account_number: accountNumber,
        account_holder: accountHolder,
        momo_enabled: momoEnabled,
        vnpay_enabled: vnpayEnabled,
        new_order_email: newOrderEmail,
        low_stock_email: lowStockEmail,
        new_user_email: newUserEmail,
        browser_push: browserPush
      };
      await adminService.updateSystemSettings(payload);
      setOriginalSettings(payload);
      message.success('Đã lưu cấu hình hệ thống thành công!');
    } catch (err) {
      console.error('Không thể cập nhật cấu hình hệ thống:', err.message);
      message.error('Lưu cấu hình thất bại: ' + err.message);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="col-span-12 space-y-12">
            {/* Store Information */}
            <div className="grid grid-cols-12 gap-gutter">
              <div className="col-span-12 md:col-span-4">
                <h3 className="font-headline-md text-headline-md text-on-surface">Thông tin Cửa hàng</h3>
                <p className="font-body-md text-on-surface-variant mt-2">Thông tin này sẽ hiển thị trên hóa đơn và liên hệ khách hàng.</p>
              </div>
              <div className="col-span-12 md:col-span-8 bg-surface-container p-8 border border-outline">
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block font-label-md text-on-surface-variant mb-1">Tên cửa hàng</label>
                    <input 
                      className="w-full bg-transparent border-b border-outline py-2 font-body-md focus:border-primary transition-colors" 
                      type="text" 
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-md text-on-surface-variant mb-1">Số điện thoại</label>
                      <input 
                        className="w-full bg-transparent border-b border-outline py-2 font-body-md focus:border-primary transition-colors" 
                        type="text" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block font-label-md text-on-surface-variant mb-1">Email liên hệ</label>
                      <input 
                        className="w-full bg-transparent border-b border-outline py-2 font-body-md focus:border-primary transition-colors" 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-label-md text-on-surface-variant mb-1">Địa chỉ trụ sở</label>
                    <input 
                      className="w-full bg-transparent border-b border-outline py-2 font-body-md focus:border-primary transition-colors" 
                      type="text" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Motif Divider */}
            <div className="motif-divider flex items-center gap-4">
              <div className="h-px bg-outline-variant flex-1"></div>
              <span className="material-symbols-outlined text-outline-variant" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <div className="h-px bg-outline-variant flex-1"></div>
            </div>

            {/* Shipping & Fees */}
            <div className="grid grid-cols-12 gap-gutter">
              <div className="col-span-12 md:col-span-4">
                <h3 className="font-headline-md text-headline-md text-on-surface">Vận chuyển &amp; Phí</h3>
                <p className="font-body-md text-on-surface-variant mt-2">Cấu hình mức phí vận chuyển dựa trên khu vực.</p>
              </div>
              <div className="col-span-12 md:col-span-8 bg-surface-container p-8 border border-outline">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-outline-variant bg-surface-bright">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">local_shipping</span>
                      <span className="font-body-md font-bold">Nội thành TP.HCM</span>
                    </div>
                    <span className="font-body-md text-primary">30.000 đ</span>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-outline-variant bg-surface-bright">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">flight_takeoff</span>
                      <span className="font-body-md font-bold">Toàn quốc (Tiêu chuẩn)</span>
                    </div>
                    <span className="font-body-md text-primary">50.000 đ</span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => message.warning("Chức năng thêm khu vực giao hàng sẽ được phát triển ở phiên bản kế tiếp.")}
                    className="w-full py-3 border border-dashed border-outline text-on-surface-variant font-label-md hover:bg-surface transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">add</span> Thêm khu vực vận chuyển
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="col-span-12 space-y-12">
            <div className="grid grid-cols-12 gap-gutter">
              <div className="col-span-12 md:col-span-4">
                <h3 className="font-headline-md text-headline-md text-on-surface">Cấu hình Thanh toán</h3>
                <p className="font-body-md text-on-surface-variant mt-2">Quản lý thông tin nhận thanh toán và tích hợp ví điện tử.</p>
              </div>
              <div className="col-span-12 md:col-span-8 space-y-8">
                <div className="bg-surface-container p-8 border border-outline">
                  <h4 className="font-label-md text-primary uppercase tracking-widest mb-6">Chuyển khoản Ngân hàng</h4>
                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label className="block font-label-md text-on-surface-variant mb-1">Tên ngân hàng</label>
                      <input 
                        className="w-full bg-transparent border-b border-outline py-2 font-body-md focus:border-primary transition-colors" 
                        type="text" 
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-label-md text-on-surface-variant mb-1">Số tài khoản</label>
                        <input 
                          className="w-full bg-transparent border-b border-outline py-2 font-body-md focus:border-primary transition-colors" 
                          type="text" 
                          value={accountNumber}
                          onChange={(e) => setAccountNumber(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block font-label-md text-on-surface-variant mb-1">Chủ tài khoản</label>
                        <input 
                          className="w-full bg-transparent border-b border-outline py-2 font-body-md focus:border-primary transition-colors" 
                          type="text" 
                          value={accountHolder}
                          onChange={(e) => setAccountHolder(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container p-8 border border-outline">
                  <h4 className="font-label-md text-primary uppercase tracking-widest mb-6">Tích hợp Ví điện tử</h4>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-body-md font-bold">Ví MoMo</p>
                        <p className="text-xs text-on-surface-variant">Tự động xác nhận giao dịch qua API</p>
                      </div>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input 
                          className="sr-only peer" 
                          type="checkbox" 
                          checked={momoEnabled}
                          onChange={(e) => setMomoEnabled(e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-tertiary-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-body-md font-bold">VNPay</p>
                        <p className="text-xs text-on-surface-variant">Cổng thanh toán quốc gia</p>
                      </div>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input 
                          className="sr-only peer" 
                          type="checkbox" 
                          checked={vnpayEnabled}
                          onChange={(e) => setVnpayEnabled(e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-tertiary-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="col-span-12 space-y-12">
            <div className="grid grid-cols-12 gap-gutter">
              <div className="col-span-12 md:col-span-4">
                <h3 className="font-headline-md text-headline-md text-on-surface">Cấu hình Thông báo</h3>
                <p className="font-body-md text-on-surface-variant mt-2">Quản lý cách hệ thống gửi tin cho quản trị viên và khách hàng.</p>
              </div>
              <div className="col-span-12 md:col-span-8 bg-surface-container p-8 border border-outline">
                <div className="space-y-8">
                  <div>
                    <h4 className="font-label-md text-primary uppercase tracking-widest mb-6">Thông báo Email</h4>
                    <div className="space-y-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-body-md font-bold">Đơn hàng mới</p>
                          <p className="text-xs text-on-surface-variant">Gửi email cho Admin khi có đơn hàng mới được tạo.</p>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                          <input 
                            className="sr-only peer" 
                            type="checkbox" 
                            checked={newOrderEmail}
                            onChange={(e) => setNewOrderEmail(e.target.checked)}
                          />
                          <div className="w-11 h-6 bg-tertiary-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </div>
                      </div>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-body-md font-bold">Hàng tồn kho thấp</p>
                          <p className="text-xs text-on-surface-variant">Cảnh báo khi sản phẩm sắp hết hàng.</p>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                          <input 
                            className="sr-only peer" 
                            type="checkbox" 
                            checked={lowStockEmail}
                            onChange={(e) => setLowStockEmail(e.target.checked)}
                          />
                          <div className="w-11 h-6 bg-tertiary-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </div>
                      </div>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-body-md font-bold">Đăng ký người dùng mới</p>
                          <p className="text-xs text-on-surface-variant">Thông báo khi có tài khoản khách hàng mới.</p>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                          <input 
                            className="sr-only peer" 
                            type="checkbox" 
                            checked={newUserEmail}
                            onChange={(e) => setNewUserEmail(e.target.checked)}
                          />
                          <div className="w-11 h-6 bg-tertiary-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-outline-variant">
                    <h4 className="font-label-md text-primary uppercase tracking-widest mb-6">Cảnh báo Hệ thống</h4>
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-body-md font-bold">Thông báo đẩy trình duyệt</p>
                        <p className="text-xs text-on-surface-variant">Hiển thị thông báo trực tiếp trên màn hình quản trị.</p>
                      </div>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input 
                          className="sr-only peer" 
                          type="checkbox" 
                          checked={browserPush}
                          onChange={(e) => setBrowserPush(e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-tertiary-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md parchment-texture">
      <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto">
        {/* Page Header */}
        <header className="mb-12">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Cài đặt Hệ thống</h2>
          <p className="font-body-md text-on-surface-variant">Quản lý cấu hình cửa hàng, thanh toán và bảo mật tài khoản.</p>
        </header>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-x-8 gap-y-2 mb-10 border-b border-outline-variant">
          <button 
            className={`pb-4 font-label-md text-label-md uppercase tracking-widest border-b-2 transition-all duration-300 ${
              activeTab === 'general' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-on-surface-variant hover:text-primary'
            }`}
            onClick={() => setActiveTab('general')}
          >
            Thông tin chung
          </button>
          <button 
            className={`pb-4 font-label-md text-label-md uppercase tracking-widest border-b-2 transition-all duration-300 ${
              activeTab === 'payment' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-on-surface-variant hover:text-primary'
            }`}
            onClick={() => setActiveTab('payment')}
          >
            Thanh toán
          </button>
          <button 
            className={`pb-4 font-label-md text-label-md uppercase tracking-widest border-b-2 transition-all duration-300 ${
              activeTab === 'notifications' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-on-surface-variant hover:text-primary'
            }`}
            onClick={() => setActiveTab('notifications')}
          >
            Thông báo
          </button>
        </div>

        {/* Settings Content Container */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-12 gap-8">
            {renderTabContent()}
          </div>

          {/* Actions Footer */}
          <footer className="mt-16 pt-8 border-t border-outline-variant flex flex-wrap justify-end gap-4">
            <button 
              type="button"
              onClick={handleCancel}
              className="px-8 py-3 border border-primary text-primary font-label-md uppercase tracking-widest hover:bg-primary-fixed transition-colors"
            >
              Hủy thay đổi
            </button>
            <button 
              type="submit"
              className="px-8 py-3 bg-primary text-on-primary font-label-md uppercase tracking-widest flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-sm">save</span>
              Lưu cấu hình
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}