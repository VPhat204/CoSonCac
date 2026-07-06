import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function AdminLayout() {
  const location = useLocation();

  const getLinkClass = (path) => {
    const isCurrent = location.pathname === path;
    return isCurrent
      ? "text-on-primary bg-primary font-bold flex items-center space-x-3 px-4 py-3 border-r-4 border-secondary-fixed translate-x-1 duration-200"
      : "text-on-surface-variant flex items-center space-x-3 px-4 py-3 hover:bg-surface-container-high hover:text-primary transition-all";
  };

  return (
    <div className="min-h-screen flex bg-background text-on-surface font-body-md overflow-x-hidden">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col pt-8 pb-4 border-r border-outline bg-surface z-50">
        <div className="px-6 mb-12">
          <Link to="/admin" className="font-display-lg text-headline-md text-primary tracking-tight block">Cổ Phong Các</Link>
          <p className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant opacity-70">Quản trị viên</p>
        </div>
        <nav className="flex-1 space-y-1">
          <Link className={getLinkClass('/admin')} to="/admin">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-label-md text-label-md uppercase tracking-wider">Tổng Quan</span>
          </Link>
          <Link className={getLinkClass('/admin/users')} to="/admin/users">
            <span className="material-symbols-outlined">group</span>
            <span className="font-label-md text-label-md uppercase tracking-wider">Người Dùng</span>
          </Link>
          <Link className={getLinkClass('/admin/orders')} to="/admin/orders">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="font-label-md text-label-md uppercase tracking-wider">Đơn Hàng</span>
          </Link>
          <Link className={getLinkClass('/admin/inventory')} to="/admin/inventory">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-label-md text-label-md uppercase tracking-wider">Kho Hàng</span>
          </Link>
          <Link className={getLinkClass('/admin/settings')} to="/admin/settings">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-label-md text-label-md uppercase tracking-wider">Cài Đặt</span>
          </Link>
        </nav>
        <div className="px-4 py-4 border-t border-outline/30">
          <Link className="text-primary flex items-center space-x-3 px-4 py-3 hover:bg-surface-container-high hover:text-secondary duration-200" to="/">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-label-md text-label-md uppercase tracking-wider">Thoát Admin</span>
          </Link>
        </div>
      </aside>

      {/* Main Admin Content Container */}
      <div className="ml-64 flex-1 min-h-screen flex flex-col">
        {/* Top Header */}
        <header className="flex-shrink-0 flex justify-between items-center px-8 py-4 border-b border-outline/30 bg-surface">
          <div>
            <h2 className="font-headline-md text-primary font-bold">Cổ Phong Các Admin</h2>
            <p className="text-sm text-on-surface-variant">Hệ thống quản trị và kiểm kê di sản</p>
          </div>
          <div className="flex items-center gap-4">
            {(() => {
              const userData = localStorage.getItem('user');
              const currentUser = userData ? JSON.parse(userData) : null;
              const name = currentUser ? (currentUser.fullName || currentUser.full_name || 'Admin') : 'Admin';
              return (
                <>
                  <span className="text-sm font-medium text-on-surface-variant">Xin chào, {name}</span>
                  {currentUser && currentUser.avatar ? (
                    <img 
                      src={currentUser.avatar} 
                      alt="Avatar" 
                      className="w-10 h-10 rounded-full object-cover border border-primary/20"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary-container text-white flex items-center justify-center font-bold">
                      {name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </header>
        {/* Render child pages */}
        <div className="flex-1 bg-surface-container-low">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
