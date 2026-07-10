import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../services/admin.service';
import { exportDashboardToExcel } from '../utils/exportDashboardExcel';

export default function AdminDashboard() {
  const [period, setPeriod] = useState('week');
  const [offset, setOffset] = useState(0);
  const [orders, setOrders] = useState([]);
  const [, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalProducts: 0,
    totalArtists: 0,
    totalCategories: 0,
    chartData: [],
    distribution: [],
    stockWarnings: [],
    dateRangeText: ''
  });

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const statsData = await adminService.getDashboardStats(period, offset);

        const normalizedOrders = (statsData.orders || []).map(order => ({
          ...order,
          total: parseFloat(order.total_amount),
          status: order.order_status,
          name: order.user_name || order.receiver_name || 'Khách vãng lai',
          category: order.items?.[0]?.category || 'Tuồng'
        }));
        setOrders(normalizedOrders);
        setStats(statsData);
      } catch (err) {
        console.error('Không thể lấy dữ liệu thống kê dashboard:', err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardData();
  }, [period, offset]);

  const handlePeriodChange = (newPeriod) => {
    setPeriod(newPeriod);
    setOffset(0);
  };

  const handlePrev = () => {
    setOffset(prev => prev - 1);
  };

  const handleNext = () => {
    setOffset(prev => prev + 1);
  };

  const formatChartValue = (val) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
    return val.toString();
  };

  const maxValue = Math.max(...(stats.chartData || []).map(d => d.value), 1);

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
            onClick={() => exportDashboardToExcel(stats, orders)}
            className="bg-primary text-on-primary font-label-md text-label-md px-6 py-3 flex items-center space-x-2 transition-transform active:scale-95 duration-150 cursor-pointer hover:bg-primary/90"
          >
            <span className="material-symbols-outlined">download</span>
            <span>XUẤT BÁO CÁO</span>
          </button>
        </section>

        {/* Stats Grid (Bento Style) */}
        <section className="grid grid-cols-12 gap-gutter">
          {/* Revenue Chart */}
          <div className="col-span-12 lg:col-span-8 bg-surface border border-on-background p-8 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div className="space-y-3">
                <h3 className="font-headline-md text-headline-md text-primary">Doanh Thu Tổng Thể</h3>
                
                {/* Time range selection controls */}
                <div className="flex items-center space-x-2 bg-surface-container border border-outline p-1.5 font-label-md text-xs rounded">
                  <select 
                    value={period} 
                    onChange={(e) => handlePeriodChange(e.target.value)}
                    className="bg-transparent border-0 focus:ring-0 cursor-pointer text-on-surface uppercase tracking-wider pr-8 py-0.5 text-xs font-bold font-label-md"
                  >
                    <option value="week" className="bg-surface text-on-surface">Theo Tuần</option>
                    <option value="month" className="bg-surface text-on-surface">Theo Tháng</option>
                    <option value="year" className="bg-surface text-on-surface">Theo Năm</option>
                  </select>
                  
                  <div className="h-4 w-px bg-outline mx-1"></div>
                  
                  <button 
                    type="button"
                    onClick={handlePrev}
                    className="p-1 hover:bg-surface-container-high active:scale-95 duration-100 flex items-center justify-center text-primary rounded"
                    title="Kỳ trước"
                  >
                    <span className="material-symbols-outlined text-sm font-bold">chevron_left</span>
                  </button>
                  
                  <span className="text-on-surface tracking-wider px-2 font-bold select-none text-xs">
                    {stats.dateRangeText || 'Đang tải...'}
                  </span>
                  
                  <button 
                    type="button"
                    onClick={handleNext}
                    disabled={offset >= 0}
                    className={`p-1 flex items-center justify-center text-primary duration-100 rounded ${
                      offset >= 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-surface-container-high active:scale-95'
                    }`}
                    title="Kỳ sau"
                  >
                    <span className="material-symbols-outlined text-sm font-bold">chevron_right</span>
                  </button>
                </div>
              </div>
              <div className="text-right mt-2 sm:mt-0">
                <span className="font-display-lg text-headline-lg text-on-surface">
                  {stats.totalRevenue.toLocaleString('vi-VN')} <span className="text-label-md text-secondary">VNĐ</span>
                </span>
              </div>
            </div>
            {/* Chart */}
            <div className="h-64 flex items-end space-x-4 pb-4">
              {(stats.chartData || []).map((item, index) => (
                <div 
                  key={index} 
                  className="flex-1 bg-surface-container-high relative group cursor-pointer hover:bg-primary/20 transition-colors"
                  style={{ height: `${(item.value / maxValue) * 100}%` }}
                >
                  <div className="absolute inset-x-0 bottom-0 bg-primary h-full opacity-10 group-hover:opacity-30"></div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 font-label-md text-primary whitespace-nowrap">
                    {formatChartValue(item.value)}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 font-label-md text-on-surface-variant opacity-60">
              {(stats.chartData || []).map((item, index) => (
                <span key={index}>{item.day}</span>
              ))}
            </div>
          </div>

          {/* Distribution by Genre */}
          <div className="col-span-12 lg:col-span-4 bg-surface border border-on-background p-8 flex flex-col">
            <h3 className="font-headline-md text-headline-md text-primary mb-6">Đơn Hàng Theo Loại Hình</h3>
            <div className="flex-1 space-y-6">
              {(stats.distribution || []).map((item, index) => (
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
                {stats.stockWarnings?.length > 0 ? (
                  stats.stockWarnings.map((item, index) => (
                    <div key={index} className="p-3 bg-surface-container-low border-l-4 border-primary">
                      <p className="font-label-md text-xs text-primary mb-1">CẢNH BÁO KHO</p>
                      <p className="font-body-md text-sm">Mặt hàng "{item.name}" chỉ còn {item.total_stock} sản phẩm.</p>
                    </div>
                  ))
                ) : (
                  <div className="p-3 bg-surface-container-low border-l-4 border-secondary">
                    <p className="font-label-md text-xs text-secondary mb-1">KHO HÀNG</p>
                    <p className="font-body-md text-sm">Tất cả mặt hàng đều có lượng tồn kho an toàn.</p>
                  </div>
                )}
                <div className="p-3 bg-surface-container-low border-l-4 border-secondary">
                  <p className="font-label-md text-xs text-secondary mb-1">HỆ THỐNG</p>
                  <p className="font-body-md text-sm">Hệ thống hoạt động ổn định và an toàn.</p>
                </div>
                <div className="p-3 bg-surface-container-low border-l-4 border-tertiary">
                  <p className="font-label-md text-xs text-on-surface-variant mb-1">NHẮC NHỞ</p>
                  <p className="font-body-md text-sm">Kiểm tra và chuẩn bị các đơn hàng mới hôm nay.</p>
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
            <p className="font-display-lg text-headline-lg mt-2">{stats.totalProducts.toLocaleString('vi-VN')}</p>
          </div>
          <div className="bg-surface border border-outline p-8 text-center flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <h4 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Nghệ sĩ hợp tác</h4>
            <p className="font-display-lg text-headline-lg mt-2">{stats.totalArtists.toLocaleString('vi-VN')}</p>
          </div>
          <div className="bg-surface border border-outline p-8 text-center flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>history_edu</span>
            <h4 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant">Di sản bảo tồn</h4>
            <p className="font-display-lg text-headline-lg mt-2">{stats.totalCategories.toLocaleString('vi-VN')}</p>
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