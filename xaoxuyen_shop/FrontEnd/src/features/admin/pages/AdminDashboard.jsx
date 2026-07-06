import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../services/admin.service';

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const list = await adminService.getAdminOrders();
        const normalized = list.map(order => ({
          ...order,
          total: parseFloat(order.total_amount),
          status: order.order_status,
          name: order.user_name || order.receiver_name || 'Khách vãng lai'
        }));
        setOrders(normalized);
      } catch (err) {
        console.error('Không thể lấy danh sách đơn hàng cho dashboard:', err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  // Mock data for chart
  const chartData = [
    { day: 'Thứ 2', value: 32 },
    { day: 'Thứ 3', value: 24 },
    { day: 'Thứ 4', value: 36 },
    { day: 'Thứ 5', value: 18 },
    { day: 'Thứ 6', value: 42 },
    { day: 'Thứ 7', value: 28 },
  ];
  const maxValue = Math.max(...chartData.map(d => d.value));

  // Mock distribution data
  const distribution = [
    { label: 'TUỒNG', percentage: 45 },
    { label: 'CHÈO', percentage: 30 },
    { label: 'CẢI LƯƠNG', percentage: 25 },
  ];

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md pattern-overlay">
      <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto space-y-12">
        {/* Welcome Header */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Chào mừng trở lại, Nghệ nhân Quản trị</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Dưới đây là tóm tắt hoạt động của Hồn Việt Phục Trang hôm nay.</p>
          </div>
          <button 
            className="bg-primary text-on-primary font-label-md text-label-md px-6 py-3 flex items-center space-x-2 transition-transform active:scale-95 duration-150"
          >
            <span className="material-symbols-outlined">download</span>
            <span>XUẤT BÁO CÁO</span>
          </button>
        </section>

        {/* Stats Grid (Bento Style) */}
        <section className="grid grid-cols-12 gap-gutter">
          {/* Revenue Chart */}
          <div className="col-span-12 lg:col-span-8 bg-surface border border-on-background p-8 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
              <div>
                <h3 className="font-headline-md text-headline-md text-primary">Doanh Thu Tổng Thể</h3>
                <p className="font-body-md text-on-surface-variant">Tăng trưởng 15% so với tháng trước</p>
              </div>
              <div className="text-right mt-2 sm:mt-0">
                <span className="font-display-lg text-headline-lg text-on-surface">
                  {totalRevenue.toLocaleString('vi-VN')} <span className="text-label-md text-secondary">VNĐ</span>
                </span>
              </div>
            </div>
            {/* Chart */}
            <div className="h-64 flex items-end space-x-4 pb-4">
              {chartData.map((item, index) => (
                <div 
                  key={index} 
                  className="flex-1 bg-surface-container-high relative group cursor-pointer hover:bg-primary/20 transition-colors"
                  style={{ height: `${(item.value / maxValue) * 100}%` }}
                >
                  <div className="absolute inset-x-0 bottom-0 bg-primary h-full opacity-10 group-hover:opacity-30"></div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 font-label-md text-primary whitespace-nowrap">
                    {item.value}M
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 font-label-md text-on-surface-variant opacity-60">
              {chartData.map((item, index) => (
                <span key={index}>{item.day}</span>
              ))}
            </div>
          </div>

          {/* Distribution by Genre */}
          <div className="col-span-12 lg:col-span-4 bg-surface border border-on-background p-8 flex flex-col">
            <h3 className="font-headline-md text-headline-md text-primary mb-6">Đơn Hàng Theo Loại Hình</h3>
            <div className="flex-1 space-y-6">
              {distribution.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between font-label-md">
                    <span>{item.label}</span>
                    <span className="text-primary">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-surface-container-high h-2">
                    <div className="bg-primary h-full" style={{ width: `${item.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-outline/30">
              <div className="flex items-center space-x-2 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary">trending_up</span>
                <span className="font-body-md italic text-sm">Nhu cầu Cải Lương đang tăng 5% trong tuần này.</span>
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="col-span-12 lg:col-span-9 bg-surface border border-on-background overflow-hidden">
            <div className="px-8 py-6 border-b border-outline flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline-md text-headline-md text-on-surface">Đơn Hàng Mới Cần Xử Lý</h3>
              <Link className="text-primary font-label-md text-label-md hover:underline" to="/admin/orders">
                XEM TẤT CẢ
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container font-label-md text-on-surface-variant border-b border-outline">
                    <th className="px-8 py-4">MÃ ĐƠN</th>
                    <th className="px-8 py-4">NGHỆ SĨ / KHÁCH HÀNG</th>
                    <th className="px-8 py-4">LOẠI HÌNH</th>
                    <th className="px-8 py-4">GIÁ TRỊ</th>
                    <th className="px-8 py-4">TRẠNG THÁI</th>
                    <th className="px-8 py-4"></th>
                  </tr>
                </thead>
                <tbody className="font-body-md text-on-surface">
                  {orders.length > 0 ? (
                    orders.slice(0, 3).map((order) => (
                      <tr key={order.id} className="border-b border-outline/30 hover:bg-surface-container-low transition-colors">
                        <td className="px-8 py-4 font-bold">#{order.id}</td>
                        <td className="px-8 py-4">{order.name}</td>
                        <td className="px-8 py-4">
                          <span className="px-3 py-1 bg-surface-container-high border border-secondary text-secondary-container text-xs font-bold uppercase">
                            {order.items?.[0]?.category || 'Tuồng'}
                          </span>
                        </td>
                        <td className="px-8 py-4">{order.total.toLocaleString('vi-VN')}₫</td>
                        <td className="px-8 py-4">
                          <span className="flex items-center space-x-1 text-primary">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                            <span>{order.status || 'Chờ duyệt'}</span>
                          </span>
                        </td>
                        <td className="px-8 py-4 text-right">
                          <button className="material-symbols-outlined hover:text-primary">more_vert</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <>
                      <tr className="border-b border-outline/30 hover:bg-surface-container-low transition-colors">
                        <td className="px-8 py-4 font-bold">#CPC-7821</td>
                        <td className="px-8 py-4">Nguyễn Hoàng Nam</td>
                        <td className="px-8 py-4">
                          <span className="px-3 py-1 bg-surface-container-high border border-secondary text-secondary-container text-xs font-bold uppercase">Tuồng</span>
                        </td>
                        <td className="px-8 py-4">12.500.000₫</td>
                        <td className="px-8 py-4">
                          <span className="flex items-center space-x-1 text-primary">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                            <span>Chờ duyệt</span>
                          </span>
                        </td>
                        <td className="px-8 py-4 text-right">
                          <button className="material-symbols-outlined hover:text-primary">more_vert</button>
                        </td>
                      </tr>
                      <tr className="border-b border-outline/30 hover:bg-surface-container-low transition-colors">
                        <td className="px-8 py-4 font-bold">#CPC-7822</td>
                        <td className="px-8 py-4">Đoàn Cải Lương HP</td>
                        <td className="px-8 py-4">
                          <span className="px-3 py-1 bg-surface-container-high border border-secondary text-secondary-container text-xs font-bold uppercase">Cải Lương</span>
                        </td>
                        <td className="px-8 py-4">45.000.000₫</td>
                        <td className="px-8 py-4">
                          <span className="flex items-center space-x-1 text-secondary">
                            <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                            <span>Đang chuẩn bị</span>
                          </span>
                        </td>
                        <td className="px-8 py-4 text-right">
                          <button className="material-symbols-outlined hover:text-primary">more_vert</button>
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* System Notifications */}
          <div className="col-span-12 lg:col-span-3 space-y-gutter">
            <div className="bg-surface border border-on-background p-6">
              <h3 className="font-label-md text-label-md uppercase tracking-widest text-primary mb-4">Thông báo hệ thống</h3>
              <div className="space-y-4">
                <div className="p-3 bg-surface-container-low border-l-4 border-primary">
                  <p className="font-label-md text-xs text-primary mb-1">CẢNH BÁO KHO</p>
                  <p className="font-body-md text-sm">Mặt hàng "Mão Tuồng Quan Võ" chỉ còn 2 sản phẩm.</p>
                </div>
                <div className="p-3 bg-surface-container-low border-l-4 border-secondary">
                  <p className="font-label-md text-xs text-secondary mb-1">CẬP NHẬT</p>
                  <p className="font-body-md text-sm">Hệ thống thanh toán đã được nâng cấp bảo mật.</p>
                </div>
                <div className="p-3 bg-surface-container-low border-l-4 border-tertiary">
                  <p className="font-label-md text-xs text-on-surface-variant mb-1">NHẮC NHỞ</p>
                  <p className="font-body-md text-sm">Kiểm kê định kỳ tháng 10 dự kiến vào ngày 25.</p>
                </div>
              </div>
            </div>

            {/* Highlight Card */}
            <div className="relative bg-primary p-6 text-on-primary overflow-hidden group">
              <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
              </div>
              <h4 className="font-headline-md text-headline-md relative z-10">Tồn kho cao</h4>
              <p className="font-body-md opacity-80 relative z-10 mt-2">Dòng sản phẩm Cải Lương đang có lượng tồn kho ổn định.</p>
              <button className="mt-4 border border-on-primary px-4 py-2 font-label-md text-label-md relative z-10 hover:bg-on-primary hover:text-primary transition-colors">
                XEM KHO
              </button>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="relative py-8">
          <div aria-hidden="true" className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-outline"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-background px-4">
              <div className="w-8 h-8 rounded-full border border-primary flex items-center justify-center">
                <div className="w-4 h-4 bg-primary rotate-45"></div>
              </div>
            </span>
          </div>
        </div>

        {/* Artisan Spotlight / Featured Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="bg-surface border border-outline p-8 text-center flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>palette</span>
            <h4 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Sản phẩm nghệ thuật</h4>
            <p className="font-display-lg text-headline-lg mt-2">1,204</p>
          </div>
          <div className="bg-surface border border-outline p-8 text-center flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <h4 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Nghệ sĩ hợp tác</h4>
            <p className="font-display-lg text-headline-lg mt-2">86</p>
          </div>
          <div className="bg-surface border border-outline p-8 text-center flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>history_edu</span>
            <h4 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Di sản bảo tồn</h4>
            <p className="font-display-lg text-headline-lg mt-2">15</p>
          </div>
        </section>

        {/* Footer Decor */}
        <footer className="mt-20 py-12 border-t border-outline/30 text-center opacity-50">
          <p className="font-label-md text-label-md tracking-widest uppercase">
            Hồn Việt Phục Trang — Bản sắc dân tộc trong từng đường kim mũi chỉ
          </p>
        </footer>
      </div>
    </div>
  );
}