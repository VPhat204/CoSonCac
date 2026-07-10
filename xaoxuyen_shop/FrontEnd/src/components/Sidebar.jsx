import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/context/AuthContext';
import { useAppearance } from '../features/info/hooks/useAppearance';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { lang } = useAppearance();
  const location         = useLocation();
  const navigate         = useNavigate();

  const handleLogoutClick = (e) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  const role = user?.role || 'customer';

  const menuItems = [
    { name: lang === 'vi' ? 'Hồ Sơ Cá Nhân' : lang === 'zh' ? '个人资料' : 'Personal Profile',     path: '/profile',  icon: 'person',              show: true             },
    {
      name: lang === 'vi' ? 'Quản Trị Hệ Thống' : lang === 'zh' ? '后台管理' : 'Admin Panel',
      path: '/admin',
      icon: 'admin_panel_settings',
      show: role === 'admin',
      specialClass: 'border-outline text-[#840f16] font-bold hover:bg-surface-container-high transition-colors',
      iconClass:    'text-[#840f16]',
    },
    { name: lang === 'vi' ? 'Lịch Sử Đơn Hàng' : lang === 'zh' ? '订单历史' : 'Order History',  path: '/orders',   icon: 'history',             show: role !== 'admin' },
    { name: lang === 'vi' ? 'Sản Phẩm Đã Lưu' : lang === 'zh' ? '已收藏商品' : 'Saved Items',   path: '/wishlist',  icon: 'favorite',            show: role !== 'admin' },
    { name: lang === 'vi' ? 'Địa Chỉ Giao Hàng' : lang === 'zh' ? '收货地址' : 'Shipping Addresses', path: '/address',  icon: 'location_on',         show: role !== 'admin' },
    { name: lang === 'vi' ? 'Cài Đặt Tài Khoản' : lang === 'zh' ? '账号设置' : 'Account Settings', path: '/settings', icon: 'settings',            show: role !== 'admin' },
  ];

  return (
    <aside className="lg:col-span-3 space-y-8">
      <div>
        <h2 className="font-headline-md text-headline-md text-primary mb-6">
          {lang === 'vi' ? 'Tài Khoản' : lang === 'zh' ? '我的账户' : 'My Account'}
        </h2>
        <nav className="flex flex-col gap-2">
          {menuItems.filter(item => item.show).map(item => {
            const isActive      = location.pathname === item.path;
            const activeClass   = 'border-primary bg-primary text-on-primary font-bold';
            const inactiveClass = item.specialClass
              || 'border-outline bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors';
            const isFilledIcon  = isActive;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 border font-label-md text-label-md ${isActive ? activeClass : inactiveClass}`}
              >
                <span
                  className={`material-symbols-outlined ${item.iconClass || ''}`}
                  style={{ fontVariationSettings: isFilledIcon ? "'FILL' 1" : "'FILL' 0" }}
                >{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}

          <Link
            to="/logout"
            onClick={handleLogoutClick}
            className="flex items-center gap-3 px-4 py-3 border border-outline text-error hover:bg-error-container transition-colors font-label-md text-label-md mt-4"
          >
            <span className="material-symbols-outlined">logout</span>
            <span>{lang === 'vi' ? 'Đăng Xuất' : lang === 'zh' ? '退出登录' : 'Log Out'}</span>
          </Link>
        </nav>
      </div>

      <div className="p-6 border border-outline bg-surface-variant/30 hidden lg:block">
        <p className="font-headline-md text-headline-md text-secondary mb-2">
          {lang === 'vi' ? 'Hỗ Trợ Nghệ Nhân' : lang === 'zh' ? '支持手艺人' : 'Support Artisans'}
        </p>
        <p className="font-body-md text-body-md text-on-surface-variant italic">
          {lang === 'vi' 
            ? '"Mỗi bộ trang phục là một linh hồn của di sản. Chúng tôi luôn đồng hành cùng bạn trong hành trình gìn giữ văn hóa."' 
            : lang === 'zh' 
              ? '"每一件华服都是非遗的灵魂。我们始终与您同行，共同守护传统文化。"' 
              : '"Each attire is the soul of heritage. We accompany you on the path of cultural preservation."'}
        </p>
      </div>
    </aside>
  );
}
