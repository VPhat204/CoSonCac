import React from 'react';
import { Link } from 'react-router-dom';
import { useAdminInventory } from '../hooks/useAdminInventory';
import message from '../../../utils/message';

export default function InventoryManagement() {
  const {
    items,
    showModal,
    setShowModal,
    formName,
    setFormName,
    formCategory,
    setFormCategory,
    formMaterial,
    setFormMaterial,
    formStock,
    setFormStock,
    formPrice,
    setFormPrice,
    formWarning,
    setFormWarning,
    formImageBase64,
    setFormImageBase64,
    handleImageChange,
    loadInventory,
    deleteItem,
    handleAddItem,
    totalItems,
    lowStockItems
  } = useAdminInventory();

  const adjustStock = (itemId, delta) => {
    message.warning("Vui lòng thực hiện nhập kho chi tiết theo kích thước và màu sắc trong phần quản lý biến thể sản phẩm.");
  };

  const getCategoryBadge = (category) => {
    const colors = {
      'Tuồng': 'bg-primary text-on-primary',
      'Chèo': 'bg-tertiary-container text-on-tertiary',
      'Cải Lương': 'bg-primary text-on-primary',
      'Phụ kiện': 'bg-tertiary-container text-on-tertiary'
    };
    return colors[category] || 'bg-surface-container-high text-on-surface-variant';
  };


  return (
    <div className="min-h-screen parchment-texture text-on-surface font-body-md">
      <div className="p-margin-mobile md:p-margin-desktop max-w-container-max mx-auto">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Quản lý Kho hàng</h2>
            <p className="text-on-surface-variant max-w-2xl">
              Theo dõi và quản lý các tác phẩm phục trang nghệ thuật truyền thống. Bảo tồn giá trị văn hóa qua từng đường kim mũi chỉ.
            </p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowModal(true)}
              className="bg-primary text-secondary-fixed font-label-md text-label-md px-6 py-3 uppercase tracking-wider flex items-center gap-2 hover:bg-primary-container transition-colors duration-200 active:scale-95"
            >
              <span className="material-symbols-outlined">add</span>
              Thêm sản phẩm mới
            </button>
          </div>
        </header>

        {/* Stats Grid (Bento Style) */}
        <div className="grid grid-cols-12 gap-6 mb-12">
          <div className="col-span-12 md:col-span-4 p-6 bg-surface-container border border-outline flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-primary mb-4" style={{ fontSize: '32px' }}>check_circle</span>
              <p className="font-label-md text-on-surface-variant uppercase tracking-widest">Tổng mặt hàng</p>
              <h3 className="font-headline-lg text-headline-lg">{totalItems}</h3>
            </div>
            <div className="mt-4 pt-4 border-t border-outline-variant text-secondary font-bold text-sm">
              +{Math.floor(Math.random() * 20) + 5} trong tháng này
            </div>
          </div>
          <div className="col-span-12 md:col-span-4 p-6 bg-error-container border border-error flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-error mb-4" style={{ fontSize: '32px' }}>warning</span>
              <p className="font-label-md text-on-error-container uppercase tracking-widest">Cảnh báo tồn kho</p>
              <h3 className="font-headline-lg text-headline-lg text-error">{lowStockItems}</h3>
            </div>
            <div className="mt-4 pt-4 border-t border-error/20 text-on-error-container font-bold text-sm">
              Cần nhập thêm ngay
            </div>
          </div>
          <div className="col-span-12 md:col-span-4 p-6 bg-surface-container-high border border-outline flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-label-md text-on-surface-variant uppercase tracking-widest">Loại hình phổ biến</p>
                <h3 className="font-headline-md text-headline-md mt-2">Cải Lương</h3>
              </div>
              <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 font-label-md text-xs uppercase">Hot</span>
            </div>
            <div className="mt-4 flex gap-2">
              <div className="h-2 flex-1 bg-primary"></div>
              <div className="h-2 flex-1 bg-primary/60"></div>
              <div className="h-2 flex-1 bg-primary/20"></div>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 border-b border-outline pb-6">
          <div className="relative w-full md:w-96">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
            <input 
              className="w-full bg-transparent border-0 border-b border-on-surface-variant py-2 pl-10 pr-4 focus:ring-0 focus:border-primary transition-all placeholder:text-on-surface-variant/50" 
              placeholder="Tìm kiếm phục trang, chất liệu..." 
              type="text"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button className="whitespace-nowrap px-4 py-2 border border-primary bg-primary text-on-primary font-label-md text-xs uppercase">Tất cả</button>
            <button className="whitespace-nowrap px-4 py-2 border border-outline text-on-surface-variant font-label-md text-xs uppercase hover:bg-surface-container transition-colors">Tuồng</button>
            <button className="whitespace-nowrap px-4 py-2 border border-outline text-on-surface-variant font-label-md text-xs uppercase hover:bg-surface-container transition-colors">Chèo</button>
            <button className="whitespace-nowrap px-4 py-2 border border-outline text-on-surface-variant font-label-md text-xs uppercase hover:bg-surface-container transition-colors">Cải Lương</button>
          </div>
        </div>

        {/* Inventory List (Asymmetric Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div 
              key={item.id} 
              className="motif-border bg-white group overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-72 overflow-hidden bg-surface-container flex items-center justify-center">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <span className="material-symbols-outlined text-7xl text-outline/30">style</span>
                )}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 font-label-md text-[10px] uppercase tracking-widest ${getCategoryBadge(item.category)}`}>
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-headline-md text-headline-md text-on-surface">{item.name}</h4>
                    <p className="text-sm text-on-surface-variant font-label-md uppercase">Chất liệu: {item.material}</p>
                  </div>
                  <div className="text-right">
                    <span className={`block text-2xl font-headline-md ${item.warning ? 'text-error' : 'text-on-surface'}`}>
                      {item.stock}
                    </span>
                    <span className="text-[10px] font-label-md uppercase text-on-surface-variant">Trong kho</span>
                  </div>
                </div>
                <div className={`flex items-center gap-2 mb-6 ${item.warning ? '' : 'opacity-0'}`}>
                  <span className="material-symbols-outlined text-error text-sm">warning</span>
                  <span className="text-error font-label-md text-xs uppercase">Sắp hết hàng</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => deleteItem(item.id)}
                    className="border border-error text-error py-2 px-2 hover:bg-error hover:text-white transition-all active:scale-95 flex items-center justify-center"
                    title="Xóa sản phẩm"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                  <Link 
                    to={`/admin/inventory/${item.id}`}
                    className="flex-1 border border-on-surface py-2 font-label-md text-xs uppercase hover:bg-on-surface hover:text-white transition-all active:scale-95 flex items-center justify-center"
                  >
                    Chi tiết
                  </Link>
                  <button 
                    onClick={() => adjustStock(item.id, 1)}
                    className="flex-1 bg-secondary-fixed text-on-secondary-fixed py-2 font-label-md text-xs uppercase hover:bg-secondary-container transition-all active:scale-95"
                  >
                    Nhập kho
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Motif Divider */}
        <div className="flex items-center justify-center my-20">
          <div className="h-[1px] bg-outline flex-1"></div>
          <div className="mx-8 opacity-40">
            <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>brightness_7</span>
          </div>
          <div className="h-[1px] bg-outline flex-1"></div>
        </div>

        {/* Recent Activity / Low Stock Table */}
        {lowStockItems > 0 && (
          <div className="bg-surface border border-outline overflow-hidden">
            <div className="px-6 py-4 bg-surface-container flex justify-between items-center border-b border-outline">
              <h5 className="font-headline-md text-headline-md text-primary">Cảnh báo nhập hàng</h5>
              <button className="text-primary font-label-md text-xs uppercase underline">Xem tất cả</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="px-6 py-4 font-label-md text-xs uppercase tracking-widest text-on-surface-variant">Sản phẩm</th>
                    <th className="px-6 py-4 font-label-md text-xs uppercase tracking-widest text-on-surface-variant">Loại hình</th>
                    <th className="px-6 py-4 font-label-md text-xs uppercase tracking-widest text-on-surface-variant">Hiện có</th>
                    <th className="px-6 py-4 font-label-md text-xs uppercase tracking-widest text-on-surface-variant">Ngưỡng báo động</th>
                    <th className="px-6 py-4 font-label-md text-xs uppercase tracking-widest text-on-surface-variant text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {items.filter(item => item.warning).map(item => (
                    <tr key={item.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-surface-variant border border-outline shrink-0 overflow-hidden flex items-center justify-center">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="material-symbols-outlined text-outline">style</span>
                          )}
                        </div>
                        <span className="font-bold">{item.name}</span>
                      </td>
                      <td className="px-6 py-4">{item.category}</td>
                      <td className="px-6 py-4 text-error font-bold">{item.stock}</td>
                      <td className="px-6 py-4 italic">5</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-primary hover:underline font-label-md text-xs uppercase">Đơn nhập gấp</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modal: Add Product */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="relative w-full max-w-2xl bg-surface border border-primary p-12 overflow-y-auto max-h-[90vh] custom-scrollbar">
            <div className="flex justify-between items-start mb-8">
              <h3 className="font-headline-lg text-headline-lg text-primary">Thêm phục trang mới</h3>
              <button className="material-symbols-outlined text-primary" onClick={() => setShowModal(false)}>close</button>
            </div>
            <form onSubmit={handleAddItem} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="col-span-2">
                  <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Tên sản phẩm</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2" 
                    placeholder="Ví dụ: Áo Dài Nhật Bình Thêu Phượng" 
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Ảnh sản phẩm</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2 text-sm text-on-surface-variant" 
                  />
                  {formImageBase64 && (
                    <div className="mt-2 w-20 h-20 border border-outline overflow-hidden">
                      <img src={formImageBase64} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Loại hình nghệ thuật</label>
                  <select 
                    className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                  >
                    <option>Tuồng</option>
                    <option>Chèo</option>
                    <option>Cải Lương</option>
                    <option>Phụ kiện</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Chất liệu chính</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2" 
                    placeholder="Ví dụ: Lụa, Gấm, Đồng..." 
                    type="text"
                    value={formMaterial}
                    onChange={(e) => setFormMaterial(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Số lượng nhập kho</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2" 
                    placeholder="0" 
                    type="number"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Đơn giá (VNĐ)</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2" 
                    placeholder="10000000" 
                    type="number"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Ngưỡng báo động</label>
                  <input 
                    className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2" 
                    placeholder="5" 
                    type="number"
                    value={formWarning}
                    onChange={(e) => setFormWarning(parseInt(e.target.value) || 5)}
                  />
                </div>
              </div>
              <div className="pt-8 flex gap-4">
                <button className="flex-1 bg-primary text-on-primary py-4 font-label-md uppercase tracking-widest hover:bg-primary-container transition-all" type="submit">
                  Lưu vào kho
                </button>
                <button 
                  className="flex-1 border border-on-surface py-4 font-label-md uppercase tracking-widest hover:bg-on-surface hover:text-white transition-all" 
                  type="button"
                  onClick={() => setShowModal(false)}
                >
                  Hủy bỏ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}