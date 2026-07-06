import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/context/AuthContext';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogoutClick = (e) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  const role = user?.role || 'customer';

  // Navigation items mapping
  const menuItems = [
    {
      name: 'Hồ Sơ Cá Nhân',
      path: '/profile',
      icon: 'person',
      show: true,
    },
    {
      name: 'Quản Trị Hệ Thống',
      path: '/admin',
      icon: 'admin_panel_settings',
      show: role === 'admin',
      specialClass: 'border-outline text-[#840f16] font-bold hover:bg-surface-container-high transition-colors',
      iconClass: 'text-[#840f16]',
    },
    {
      name: 'Lịch Sử Đơn Hàng',
      path: '/orders',
      icon: 'history',
      show: role !== 'admin',
    },
    {
      name: 'Sản Phẩm Đã Lưu',
      path: '/wishlist',
      icon: 'favorite',
      show: role !== 'admin',
    },
    {
      name: 'Địa Chỉ Giao Hàng',
      path: '/address',
      icon: 'location_on',
      show: role !== 'admin',
    },
  ];

  return (
    <aside className="lg:col-span-3 space-y-8">
      <div>
        <h2 className="font-headline-md text-headline-md text-primary mb-6">Tài Khoản</h2>
        <nav className="flex flex-col gap-2">
          {menuItems
            .filter((item) => item.show)
            .map((item) => {
              const isActive = location.pathname === item.path;
              const activeClass = 'border-primary bg-primary text-on-primary font-bold';
              const inactiveClass = item.specialClass || 'border-outline bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors';
              const isFilledIcon = isActive && (item.icon === 'location_on' || item.icon === 'favorite');

              return (
                <Link
                  key={item.path}
                  className={`flex items-center gap-3 px-4 py-3 border font-label-md text-label-md ${
                    isActive ? activeClass : inactiveClass
                  }`}
                  to={item.path}
                >
                  <span
                    className={`material-symbols-outlined ${item.iconClass || ''}`}
                    style={{ fontVariationSettings: isFilledIcon ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </Link>
              );
            })}

          <Link
            className="flex items-center gap-3 px-4 py-3 border border-outline text-error hover:bg-error-container transition-colors font-label-md text-label-md mt-4"
            to="/logout"
            onClick={handleLogoutClick}
          >
            <span className="material-symbols-outlined">logout</span>
            <span>Đăng Xuất</span>
          </Link>
        </nav>
      </div>
      <div className="p-6 border border-outline bg-surface-variant/30 hidden lg:block">
        <p className="font-headline-md text-headline-md text-secondary mb-2">Hỗ Trợ Nghệ Nhân</p>
        <p className="font-body-md text-body-md text-on-surface-variant italic">
          "Mỗi bộ trang phục là một linh hồn của di sản. Chúng tôi luôn đồng hành cùng bạn trong hành trình gìn giữ văn hóa."
        </p>
      </div>
    </aside>
  );
}
