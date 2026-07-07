import React, { useState } from 'react';
import { useAdminUsers } from '../hooks/useAdminUsers';
import { exportUsersToExcel } from '../utils/exportUsersExcel';

export default function UserManagement() {
  const {
    users,
    loading,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    ITEMS_PER_PAGE,
    isModalOpen,
    setIsModalOpen,
    modalMode,
    activeDropdown,
    setActiveDropdown,
    formData,
    setFormData,
    handleOpenAddModal,
    handleOpenViewModal,
    handleOpenEditModal,
    handleModalSubmit,
    toggleStatus,
    promoteUser
  } = useAdminUsers();

  // Advanced filter state
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [joinDateFrom, setJoinDateFrom] = useState('');
  const [joinDateTo, setJoinDateTo] = useState('');
  const [minOrders, setMinOrders] = useState('');
  const [maxOrders, setMaxOrders] = useState('');

  const resetAdvancedFilter = () => {
    setSearchText('');
    setJoinDateFrom('');
    setJoinDateTo('');
    setMinOrders('');
    setMaxOrders('');
  };

  const getStatusColor = (status) => {
    if (status === 'Hoạt động') return 'bg-green-700';
    if (status === 'Chờ duyệt') return 'bg-yellow-600';
    return 'bg-error';
  };

  const getRoleBadgeStyle = (role) => {
    if (role === 'Quản trị viên') return 'bg-surface-container-high border border-primary px-2 py-1 font-label-md text-[11px] text-primary';
    if (role === 'Nghệ Nhân') return 'bg-surface-container-high border border-secondary px-2 py-1 font-label-md text-[11px] text-on-secondary-container';
    if (role === 'Thợ May') return 'bg-surface-container-high border border-primary px-2 py-1 font-label-md text-[11px] text-primary';
    return 'bg-surface-container-high border border-outline px-2 py-1 font-label-md text-[11px] text-on-surface-variant';
  };

  const filteredUsers = users.filter(u => {
    const matchesRole = roleFilter === 'Tất cả' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'Tất cả' || 
      (statusFilter === 'Đang hoạt động' && u.status === 'Hoạt động') ||
      (statusFilter === 'Chờ duyệt' && u.status === 'Chờ duyệt') ||
      (statusFilter === 'Tạm khóa' && u.status === 'Bị khóa');

    // Advanced filters
    const matchesSearch = !searchText ||
      u.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchText.toLowerCase());

    const userJoinDate = u.joinDate ? new Date(u.joinDate.split('/').reverse().join('-')) : null;
    const matchesDateFrom = !joinDateFrom || (userJoinDate && userJoinDate >= new Date(joinDateFrom));
    const matchesDateTo   = !joinDateTo   || (userJoinDate && userJoinDate <= new Date(joinDateTo));

    const orders = Number(u.orders) || 0;
    const matchesMinOrders = minOrders === '' || orders >= Number(minOrders);
    const matchesMaxOrders = maxOrders === '' || orders <= Number(maxOrders);

    return matchesRole && matchesStatus && matchesSearch && matchesDateFrom && matchesDateTo && matchesMinOrders && matchesMaxOrders;
  });

  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  const handleExportExcel = async () => {
    await exportUsersToExcel(filteredUsers);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto relative">
        {/* Page Header */}
        <div className="mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-secondary pb-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Quản Lý Người Dùng</h2>
            <p className="font-body-md text-on-surface-variant mt-2 italic">Giữ gìn tinh hoa, kết nối nghệ nhân và khán giả.</p>
          </div>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <button 
              onClick={handleOpenAddModal}
              className="bg-primary text-secondary-fixed px-6 py-2 font-label-md uppercase tracking-wider hover:bg-on-background transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              Thêm Người Dùng
            </button>
          </div>
        </div>

        {/* Stats Overview - Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="motif-border bg-surface-container-low p-6 flex flex-col justify-between h-40">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-primary">group</span>
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">Thời gian thực</span>
            </div>
            <div>
              <p className="font-label-md text-on-surface-variant uppercase text-[10px]">Tổng Người Dùng</p>
              <h3 className="font-display-lg text-headline-lg text-primary">{users.length}</h3>
            </div>
          </div>
          <div className="motif-border bg-surface-container-low p-6 flex flex-col justify-between h-40">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-primary">theater_comedy</span>
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">Thời gian thực</span>
            </div>
            <div>
              <p className="font-label-md text-on-surface-variant uppercase text-[10px]">Đang Hoạt Động</p>
              <h3 className="font-display-lg text-headline-lg text-primary">{users.filter(u => u.status === 'Hoạt động').length}</h3>
            </div>
          </div>
          <div className="motif-border bg-surface-container-low p-6 flex flex-col justify-between h-40">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-primary">person_add_alt</span>
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">Thời gian thực</span>
            </div>
            <div>
              <p className="font-label-md text-on-surface-variant uppercase text-[10px]">Yêu Cầu Chờ Duyệt</p>
              <h3 className="font-display-lg text-headline-lg text-primary">{users.filter(u => u.status === 'Chờ duyệt').length}</h3>
            </div>
          </div>
          <div className="motif-border bg-surface-container-low p-6 flex flex-col justify-between h-40">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-on-surface-variant">person_off</span>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Thời gian thực</span>
            </div>
            <div>
              <p className="font-label-md text-on-surface-variant uppercase text-[10px]">Tạm Khóa / Vô Hiệu</p>
              <h3 className="font-display-lg text-headline-lg text-on-surface-variant">{users.filter(u => u.status === 'Bị khóa').length}</h3>
            </div>
          </div>
        </div>

        {/* Filters & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-6 mb-6 bg-surface-container p-6 border border-outline-variant">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Vai trò</label>
              <select 
                value={roleFilter} 
                onChange={(e) => setRoleFilter(e.target.value)}
                className="bg-transparent border-b border-outline focus:ring-0 focus:border-primary py-1 px-0 font-label-md w-40"
              >
                <option value="Tất cả">Tất cả</option>
                <option value="Quản trị viên">Quản trị viên</option>
                <option value="Khách Hàng">Khách Hàng</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Trạng thái</label>
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent border-b border-outline focus:ring-0 focus:border-primary py-1 px-0 font-label-md w-40"
              >
                <option value="Tất cả">Tất cả</option>
                <option value="Đang hoạt động">Đang hoạt động</option>
                <option value="Chờ duyệt">Chờ duyệt</option>
                <option value="Tạm khóa">Tạm khóa</option>
              </select>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleExportExcel}
              className="border border-primary text-primary px-4 py-2 font-label-md hover:bg-primary hover:text-white transition-all flex items-center gap-2 active:scale-95 duration-150"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              Xuất Dữ Liệu ({filteredUsers.length})
            </button>
            <button
              onClick={() => setShowAdvancedFilter(prev => !prev)}
              className={`border px-4 py-2 font-label-md transition-all flex items-center gap-2 active:scale-95 duration-150 ${
                showAdvancedFilter
                  ? 'bg-on-background text-secondary-fixed border-on-background'
                  : 'border-outline hover:bg-surface-container-highest'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">tune</span>
              Lọc Nâng Cao
              {(searchText || joinDateFrom || joinDateTo || minOrders !== '' || maxOrders !== '') && (
                <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
              )}
            </button>
          </div>
        </div>

        {/* Advanced Filter Panel */}
        {showAdvancedFilter && (
          <div className="mb-6 bg-surface-container-low border border-outline p-6 space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-label-md uppercase tracking-widest text-on-surface-variant text-[11px]">Bộ lọc nâng cao</h4>
              <button
                onClick={resetAdvancedFilter}
                className="text-[11px] font-bold text-primary underline hover:text-on-background transition-colors"
              >
                Xóa tất cả
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Search by name/email */}
              <div className="flex flex-col gap-1 lg:col-span-2">
                <label className="text-[10px] font-bold uppercase text-on-surface-variant">Tìm kiếm (tên / email)</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-[16px] text-on-surface-variant">search</span>
                  <input
                    type="text"
                    placeholder="Nhập tên hoặc email..."
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                    className="w-full bg-transparent border-b border-outline focus:border-primary focus:ring-0 pl-7 pr-2 py-1.5 text-sm font-body-md"
                  />
                </div>
              </div>

              {/* Min orders */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-on-surface-variant">Đơn hàng tối thiểu</label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={minOrders}
                  onChange={e => setMinOrders(e.target.value)}
                  className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-1.5 text-sm font-body-md"
                />
              </div>

              {/* Max orders */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-on-surface-variant">Đơn hàng tối đa</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Không giới hạn"
                  value={maxOrders}
                  onChange={e => setMaxOrders(e.target.value)}
                  className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-1.5 text-sm font-body-md"
                />
              </div>

              {/* Join date from */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-on-surface-variant">Ngày tham gia từ</label>
                <input
                  type="date"
                  value={joinDateFrom}
                  onChange={e => setJoinDateFrom(e.target.value)}
                  className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-1.5 text-sm font-body-md"
                />
              </div>

              {/* Join date to */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-on-surface-variant">Ngày tham gia đến</label>
                <input
                  type="date"
                  value={joinDateTo}
                  onChange={e => setJoinDateTo(e.target.value)}
                  className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-1.5 text-sm font-body-md"
                />
              </div>
            </div>

            <p className="text-[11px] text-on-surface-variant italic">
              Tìm thấy <strong>{filteredUsers.length}</strong> người dùng phù hợp với bộ lọc hiện tại.
            </p>
          </div>
        )}

        {/* Data Table */}
        <div className="overflow-x-auto border border-on-background">
          <table className="w-full border-collapse">
            <thead className="bg-on-background text-secondary-fixed font-label-md uppercase text-[12px] tracking-widest">
              <tr>
                <th className="py-4 px-6 text-left border-r border-outline-variant/20">Người Dùng</th>
                <th className="py-4 px-6 text-left border-r border-outline-variant/20">Vai Trò</th>
                <th className="py-4 px-6 text-left border-r border-outline-variant/20">Ngày Tham Gia</th>
                <th className="py-4 px-6 text-center border-r border-outline-variant/20">Tổng Đơn</th>
                <th className="py-4 px-6 text-left border-r border-outline-variant/20">Trạng Thái</th>
                <th className="py-4 px-6 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center font-body-md text-on-surface-variant italic">
                    Đang tải danh sách người dùng từ cơ sở dữ liệu...
                  </td>
                </tr>
              ) : paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center font-body-md text-on-surface-variant italic">
                    Không tìm thấy người dùng phù hợp.
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-surface-container-low transition-colors group">
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 border border-outline overflow-hidden bg-surface-container flex items-center justify-center">
                          <span className="material-symbols-outlined text-outline text-3xl">person</span>
                        </div>
                        <div>
                          <div className="font-headline-md text-[16px] text-on-surface">{user.name}</div>
                          <div className="text-[12px] text-on-surface-variant">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      <span className={getRoleBadgeStyle(user.role)}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-body-md text-on-surface-variant">{user.joinDate}</td>
                    <td className="py-5 px-6 text-center font-bold">{user.orders}</td>
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 ${getStatusColor(user.status)}`}></span>
                        <span className="font-label-md text-[12px]">{user.status}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-right relative">
                      <div className="flex justify-end gap-3 items-center">
                        <button 
                          onClick={() => setActiveDropdown(activeDropdown === user.id ? null : user.id)}
                          className="hover:text-primary transition-transform active:scale-95 flex items-center p-1"
                        >
                          <span className="material-symbols-outlined text-[20px]">more_vert</span>
                        </button>
                        
                        {activeDropdown === user.id && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)}></div>
                            <div className="absolute right-6 top-10 w-48 bg-surface border border-outline shadow-xl z-50 rounded-sm py-1 text-left">
                              <button 
                                onClick={() => handleOpenViewModal(user)}
                                className="w-full px-4 py-2 text-xs font-bold hover:bg-surface-container-high text-on-surface flex items-center gap-2"
                              >
                                <span className="material-symbols-outlined text-[16px]">visibility</span>
                                Xem thông tin
                              </button>
                              <button 
                                onClick={() => handleOpenEditModal(user)}
                                className="w-full px-4 py-2 text-xs font-bold hover:bg-surface-container-high text-on-surface flex items-center gap-2"
                              >
                                <span className="material-symbols-outlined text-[16px]">edit</span>
                                Chỉnh sửa
                              </button>
                              {user.role !== 'Quản trị viên' && (
                                <>
                                  <button 
                                    onClick={() => {
                                      promoteUser(user.id);
                                      setActiveDropdown(null);
                                    }}
                                    className="w-full px-4 py-2 text-xs font-bold hover:bg-surface-container-high text-secondary flex items-center gap-2 border-t border-outline/20"
                                  >
                                    <span className="material-symbols-outlined text-[16px]">shield_person</span>
                                    Nâng quyền Admin
                                  </button>
                                  <button 
                                    onClick={() => {
                                      toggleStatus(user.id, user.status);
                                      setActiveDropdown(null);
                                    }}
                                    className="w-full px-4 py-2 text-xs font-bold hover:bg-surface-container-high text-error flex items-center gap-2"
                                  >
                                    <span className="material-symbols-outlined text-[16px]">
                                      {user.status === 'Bị khóa' ? "lock_open" : "lock"}
                                    </span>
                                    {user.status === 'Bị khóa' ? "Kích hoạt" : "Khóa tài khoản"}
                                  </button>
                                </>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body-md text-on-surface-variant text-[14px]">
            Hiển thị {totalItems > 0 ? startIndex + 1 : 0} - {endIndex} trong tổng số {totalItems} người dùng
          </p>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="w-10 h-10 border border-outline flex items-center justify-center hover:bg-surface-container-high disabled:opacity-30"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              {pageNumbers.map(number => (
                <button 
                  key={number}
                  onClick={() => setCurrentPage(number)}
                  className={`w-10 h-10 border flex items-center justify-center font-bold transition-colors ${
                    currentPage === number 
                      ? 'border-on-background bg-on-background text-secondary-fixed' 
                      : 'border-outline hover:bg-surface-container-high'
                  }`}
                >
                  {number}
                </button>
              ))}
              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="w-10 h-10 border border-outline flex items-center justify-center hover:bg-surface-container-high disabled:opacity-30"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          )}
        </div>

        {/* Artisan Focus Section */}
        <div className="mt-20 flex flex-col lg:flex-row gap-gutter">
          <div className="lg:w-1/3 p-10 bg-on-background text-background relative overflow-hidden flex flex-col justify-end min-h-[300px] lg:min-h-[400px]">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')]"></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-secondary text-display-lg mb-4">stars</span>
              <h4 className="font-display-lg text-headline-lg leading-tight mb-4">Nghệ Nhân Ưu Tú của Tháng</h4>
              <p className="font-body-md opacity-80 mb-6">Tôn vinh bác Lý Quốc Thắng với 12 tác phẩm Cải Lương phục dựng trong tháng này.</p>
              <button className="border-b border-secondary text-secondary font-label-md uppercase tracking-widest pb-1 hover:text-white hover:border-white transition-all">
                Xem hồ sơ chi tiết
              </button>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border border-outline p-6 flex flex-col justify-between">
              <h5 className="font-label-md uppercase tracking-widest text-primary border-b border-outline pb-2 mb-4">Yêu cầu xét duyệt mới</h5>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-2 bg-surface-container-low border-l-2 border-primary">
                  <div className="w-8 h-8 rounded-full bg-outline-variant flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">person</span>
                  </div>
                  <div className="text-[12px]">
                    <div className="font-bold">Đặng Thu Thảo</div>
                    <div className="opacity-70">Nghệ nhân thêu tay</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-surface-container-low border-l-2 border-primary">
                  <div className="w-8 h-8 rounded-full bg-outline-variant flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">person</span>
                  </div>
                  <div className="text-[12px]">
                    <div className="font-bold">Vương Nhất Anh</div>
                    <div className="opacity-70">Nhạc công đàn bầu</div>
                  </div>
                </div>
              </div>
              <button className="mt-4 text-center font-label-md text-[11px] underline">Tất cả yêu cầu (14)</button>
            </div>
            <div className="border border-outline p-6 flex flex-col justify-between">
              <h5 className="font-label-md uppercase tracking-widest text-on-surface-variant border-b border-outline pb-2 mb-4">Hoạt động hệ thống</h5>
              <div className="space-y-3">
                <div className="flex gap-2 text-[11px]">
                  <span className="material-symbols-outlined text-[14px] text-green-700">task_alt</span>
                  <span>Sao lưu dữ liệu hoàn tất (03:00 AM)</span>
                </div>
                <div className="flex gap-2 text-[11px]">
                  <span className="material-symbols-outlined text-[14px] text-primary">warning</span>
                  <span>3 tài khoản có dấu hiệu spam bình luận</span>
                </div>
                <div className="flex gap-2 text-[11px]">
                  <span className="material-symbols-outlined text-[14px] text-on-surface-variant">update</span>
                  <span>Cập nhật chính sách người dùng v2.4</span>
                </div>
              </div>
              <button className="mt-4 text-center font-label-md text-[11px] underline">Xem nhật ký hệ thống</button>
            </div>
          </div>
        </div>

        {/* Motif Divider Footer */}
        <div className="mt-20 mb-10 flex items-center justify-center gap-8">
          <div className="h-px bg-outline flex-1"></div>
          <div className="w-12 h-12 flex items-center justify-center border border-primary rotate-45">
            <span className="material-symbols-outlined text-primary -rotate-45">temple_hindu</span>
          </div>
          <div className="h-px bg-outline flex-1"></div>
        </div>

        <footer className="text-center font-label-md text-on-surface-variant opacity-50 pb-10">
          © 2024 HỒN VIỆT PHỤC TRANG - HỆ THỐNG QUẢN TRỊ TRUNG TÂM
        </footer>
      </div>

      {/* User Modal (Add / Edit / View) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-background/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border-2 border-primary max-w-lg w-full p-8 relative shadow-2xl overflow-y-auto max-h-[90vh] motif-border">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary font-bold transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <h3 className="font-headline-md text-headline-md text-primary mb-6 uppercase tracking-wider border-b border-outline/30 pb-2">
              {modalMode === 'add' ? 'Thêm Người Dùng Mới' : modalMode === 'edit' ? 'Chỉnh Sửa Người Dùng' : 'Thông Tin Chi Tiết'}
            </h3>
            
            <form onSubmit={handleModalSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant">Họ và tên</label>
                  <input 
                    type="text"
                    required
                    disabled={modalMode === 'view'}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="bg-transparent border-0 border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm disabled:opacity-65 transition-colors font-body-md"
                  />
                </div>
                
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant">Email</label>
                  <input 
                    type="email"
                    required
                    disabled={modalMode !== 'add'}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-transparent border-0 border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm disabled:opacity-65 transition-colors font-body-md"
                  />
                </div>
              </div>

              {modalMode === 'add' && (
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant">Mật khẩu</label>
                  <input 
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="bg-transparent border-0 border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm transition-colors font-body-md"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant">Số điện thoại</label>
                  <input 
                    type="text"
                    disabled={modalMode === 'view'}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-transparent border-0 border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm disabled:opacity-65 transition-colors font-body-md"
                  />
                </div>
                
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant">Ngày sinh</label>
                  <input 
                    type="date"
                    disabled={modalMode === 'view'}
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className="bg-transparent border-0 border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm disabled:opacity-65 transition-colors font-body-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant">Giới tính</label>
                  <select
                    disabled={modalMode === 'view'}
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="bg-surface border-0 border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm disabled:opacity-65 transition-colors font-body-md"
                  >
                    <option value="male">Nam</option>
                    <option value="female">Nữ</option>
                    <option value="other">Khác</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant">Vai trò</label>
                  <select
                    disabled={modalMode === 'view'}
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="bg-surface border-0 border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm disabled:opacity-65 transition-colors font-body-md"
                  >
                    <option value="customer">Khách Hàng</option>
                    <option value="admin">Quản trị viên</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-on-surface-variant">Trạng thái</label>
                  <select
                    disabled={modalMode === 'view'}
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="bg-surface border-0 border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm disabled:opacity-65 transition-colors font-body-md"
                  >
                    <option value="active">Hoạt động</option>
                    <option value="pending">Chờ duyệt</option>
                    <option value="blocked">Bị khóa</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-on-surface-variant">Địa chỉ</label>
                <textarea 
                  disabled={modalMode === 'view'}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="bg-transparent border border-outline focus:border-primary focus:ring-0 px-3 py-2 text-sm h-20 resize-none disabled:opacity-65 transition-colors font-body-md"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-outline/20">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2 border border-outline text-on-surface font-label-md uppercase text-xs tracking-wider hover:bg-surface-container-high transition-colors font-bold"
                >
                  Đóng
                </button>
                {modalMode !== 'view' && (
                  <button 
                    type="submit"
                    className="px-6 py-2 bg-primary text-secondary-fixed font-label-md uppercase text-xs tracking-wider hover:bg-on-background transition-colors font-bold"
                  >
                    Lưu Thay Đổi
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}