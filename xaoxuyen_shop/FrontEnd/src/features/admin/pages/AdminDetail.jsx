import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { adminService } from '../services/admin.service';
import message from '../../../utils/message';

export default function AdminDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Product states
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [material, setMaterial] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('');
  const [categoryId, setCategoryId] = useState(1);
  const [status, setStatus] = useState('active');
  
  const [description, setDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [craftsmanship, setCraftsmanship] = useState('');
  const [care, setCare] = useState('');
  const [roleInfo, setRoleInfo] = useState('');

  // Image states
  const [mainImage, setMainImage] = useState(null); // { id, image_url, is_main } or base64 string
  const [childImages, setChildImages] = useState([]); // Array of { id, image_url, is_main, isNew, fileData }
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        // Load categories
        const catData = await adminService.getCategories();
        setCategories(catData);

        // Load product details
        const product = await adminService.getProduct(id);
        setName(product.name || '');
        setPrice(product.price ? parseFloat(product.price) : '');
        setOldPrice(product.old_price ? parseFloat(product.old_price) : '');
        setMaterial(product.material || '');
        setEstimatedTime(product.estimated_time || '');
        setCategoryId(product.category_id || 1);
        setStatus(product.status || 'active');
        
        setDescription(product.description || '');
        setFullDescription(product.full_description || '');
        setCraftsmanship(product.craftsmanship || '');
        setCare(product.care || '');
        setRoleInfo(product.role_info || '');

        // Resolve images
        const imgs = product.images || [];
        const main = imgs.find(img => img.is_main === 1 || img.is_main === true);
        const children = imgs.filter(img => img.is_main !== 1 && img.is_main !== true);

        setMainImage(main || null);
        setChildImages(children.map(c => ({
          id: c.id,
          image_url: c.image_url,
          is_main: 0
        })));

      } catch (err) {
        console.error('Lỗi khi tải thông tin sản phẩm:', err);
        message.error('Không thể tải chi tiết sản phẩm: ' + err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  const handleMainImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMainImage({
          image_url: reader.result,
          is_main: 1,
          isNew: true
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddChildImage = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setChildImages(prev => [
          ...prev,
          {
            image_url: reader.result,
            is_main: 0,
            isNew: true,
            tempId: Date.now() + Math.random()
          }
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveChildImage = (indexToRemove) => {
    setChildImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name || !price) {
      message.warning('Vui lòng nhập tên và giá sản phẩm.');
      return;
    }

    try {
      // Compile images payload
      const imagesArr = [];
      
      // Add main image
      if (mainImage) {
        imagesArr.push({
          imageUrl: mainImage.image_url,
          isMain: true
        });
      }

      // Add child images
      childImages.forEach(img => {
        imagesArr.push({
          imageUrl: img.image_url,
          isMain: false
        });
      });

      const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') + '-' + id;

      await adminService.updateProduct(id, {
        name,
        slug,
        categoryId,
        price: parseFloat(price),
        oldPrice: oldPrice ? parseFloat(oldPrice) : null,
        status,
        description,
        fullDescription,
        material,
        roleInfo,
        craftsmanship,
        care,
        estimatedTime,
        images: imagesArr
      });

      message.success('Cập nhật thông tin bảo vật thành công!');
      navigate('/admin/inventory');
    } catch (err) {
      console.error('Lỗi lưu cập nhật:', err);
      message.error('Lỗi khi cập nhật sản phẩm: ' + err.message);
    }
  };

  const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    return `http://localhost:5000/uploads/${url}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen parchment-texture flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-5xl text-primary animate-spin mb-4 block">sync</span>
          <p className="font-headline-md text-headline-md text-primary">Đang tải thông tin chi tiết bảo vật...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen parchment-texture text-on-surface font-body-md py-12">
      <div className="max-w-container-max mx-auto px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link to="/admin/inventory" className="inline-flex items-center gap-2 text-primary hover:text-primary-container font-label-md uppercase tracking-wider text-xs">
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Quay lại kho hàng
          </Link>
        </div>

        <header className="mb-12">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Chỉnh sửa chi tiết bảo vật</h2>
          <p className="text-on-surface-variant">Cập nhật hình ảnh phụ, mô tả thủ công mỹ nghệ và các thuộc tính di sản.</p>
        </header>

        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Image Management */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-6 border border-outline shadow-sm relative">
              <h3 className="font-headline-md text-headline-md text-primary mb-4">Hình ảnh bảo vật</h3>
              
              {/* Main Image View */}
              <div className="relative aspect-[3/4] overflow-hidden border border-outline bg-surface-container-low mb-4 flex items-center justify-center">
                {mainImage ? (
                  <img 
                    className="w-full h-full object-cover" 
                    src={getImageUrl(mainImage.image_url)} 
                    alt="Main product"
                  />
                ) : (
                  <span className="material-symbols-outlined text-7xl text-outline/30">style</span>
                )}
                <div className="absolute bottom-4 right-4">
                  <label className="bg-primary text-secondary-fixed font-label-md text-xs uppercase px-4 py-2 cursor-pointer shadow-lg hover:bg-primary-container transition-colors">
                    Thay ảnh chính
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleMainImageChange} 
                      className="hidden" 
                    />
                  </label>
                </div>
              </div>

              {/* Child Images / Thumbnails */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-label-md text-xs uppercase text-on-surface-variant tracking-wider">Hình ảnh phụ (Thumbnails)</h4>
                  <label className="text-primary hover:underline font-label-md text-xs uppercase cursor-pointer flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">add</span>
                    Thêm ảnh phụ
                    <input 
                      type="file" 
                      accept="image/*" 
                      multiple 
                      onChange={handleAddChildImage} 
                      className="hidden" 
                    />
                  </label>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  {childImages.map((img, index) => (
                    <div key={img.id || img.tempId || index} className="relative aspect-square border border-outline overflow-hidden bg-surface-container-low group">
                      <img 
                        className="w-full h-full object-cover" 
                        src={getImageUrl(img.image_url)} 
                        alt={`Child ${index}`} 
                      />
                      <button 
                        type="button" 
                        onClick={() => handleRemoveChildImage(index)}
                        className="absolute top-2 right-2 bg-error text-white w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                    </div>
                  ))}
                  {childImages.length === 0 && (
                    <div className="col-span-3 border border-dashed border-outline-variant p-6 text-center text-on-surface-variant text-sm">
                      Chưa có ảnh phụ. Hãy thêm các góc chụp chi tiết hoặc họa tiết thêu.
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 border border-outline shadow-sm space-y-4">
              <h3 className="font-headline-md text-headline-md text-primary">Thông tin hiển thị</h3>
              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Trạng thái sản phẩm</label>
                <select 
                  className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2 text-sm"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="active">Đang trưng bày (Active)</option>
                  <option value="inactive">Tạm ẩn (Inactive)</option>
                </select>
              </div>
              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Danh mục cổ phong</label>
                <select 
                  className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2 text-sm"
                  value={categoryId}
                  onChange={(e) => setCategoryId(parseInt(e.target.value))}
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right Column: Editable Details Form */}
          <div className="lg:col-span-7 bg-white p-8 border border-outline shadow-sm space-y-8">
            <h3 className="font-headline-lg text-headline-md text-primary border-b border-outline pb-4">Thông tin thuộc tính di sản</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Tên bảo vật</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2 font-bold"
                  placeholder="Ví dụ: Áo Dài Nhật Bình Thêu Phượng"
                  required
                />
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Đơn giá (VNĐ)</label>
                <input 
                  type="number" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)} 
                  className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2"
                  placeholder="Giá bán hiện tại"
                  required
                />
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Giá niêm yết cũ (Không bắt buộc)</label>
                <input 
                  type="number" 
                  value={oldPrice} 
                  onChange={(e) => setOldPrice(e.target.value)} 
                  className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2"
                  placeholder="Giá gốc trước khi giảm"
                />
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Chất liệu</label>
                <input 
                  type="text" 
                  value={material} 
                  onChange={(e) => setMaterial(e.target.value)} 
                  className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2"
                  placeholder="Ví dụ: Lụa tơ tằm cổ, Nhung thêu..."
                />
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Thời gian chế tác thêu</label>
                <input 
                  type="text" 
                  value={estimatedTime} 
                  onChange={(e) => setEstimatedTime(e.target.value)} 
                  className="w-full bg-transparent border-0 border-b border-on-surface-variant focus:ring-0 focus:border-primary py-2"
                  placeholder="Ví dụ: 300 giờ thêu tay thủ công..."
                />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Mô tả tóm tắt</label>
                <textarea 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  rows={2}
                  className="w-full bg-transparent border border-on-surface-variant/30 focus:ring-1 focus:ring-primary p-3 text-sm rounded-none"
                  placeholder="Nhập đoạn giới thiệu ngắn gọn giới thiệu chung về sản phẩm..."
                />
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Mô tả chi tiết</label>
                <textarea 
                  value={fullDescription} 
                  onChange={(e) => setFullDescription(e.target.value)} 
                  rows={4}
                  className="w-full bg-transparent border border-on-surface-variant/30 focus:ring-1 focus:ring-primary p-3 text-sm rounded-none"
                  placeholder="Nhập mô tả chi tiết, cốt truyện lịch sử hoặc cấu trúc các lớp vải..."
                />
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Tay nghề thủ công (Craftsmanship)</label>
                <textarea 
                  value={craftsmanship} 
                  onChange={(e) => setCraftsmanship(e.target.value)} 
                  rows={3}
                  className="w-full bg-transparent border border-on-surface-variant/30 focus:ring-1 focus:ring-primary p-3 text-sm rounded-none"
                  placeholder="Thông tin về nghệ nhân thực hiện thêu tay, kỹ thuật may truyền thống..."
                />
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Chất liệu &amp; Hướng dẫn Bảo quản</label>
                <textarea 
                  value={care} 
                  onChange={(e) => setCare(e.target.value)} 
                  rows={3}
                  className="w-full bg-transparent border border-on-surface-variant/30 focus:ring-1 focus:ring-primary p-3 text-sm rounded-none"
                  placeholder="Ví dụ: Giặt khô chuyên nghiệp, tránh ánh nắng trực tiếp..."
                />
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase text-on-surface-variant mb-2">Vai diễn &amp; Kích cỡ phù hợp (Ví dụ: Đào nữ, Lão võ...)</label>
                <textarea 
                  value={roleInfo} 
                  onChange={(e) => setRoleInfo(e.target.value)} 
                  rows={2}
                  className="w-full bg-transparent border border-on-surface-variant/30 focus:ring-1 focus:ring-primary p-3 text-sm rounded-none"
                  placeholder="Định vị vai diễn biểu diễn trên sân khấu truyền thống..."
                />
              </div>
            </div>

            <div className="pt-6 border-t border-outline flex gap-4">
              <button 
                type="submit" 
                className="flex-1 bg-primary text-secondary-fixed py-4 font-label-md uppercase tracking-widest hover:bg-primary-container transition-all"
              >
                Lưu thay đổi
              </button>
              <button 
                type="button" 
                onClick={() => navigate('/admin/inventory')}
                className="flex-1 border border-on-surface py-4 font-label-md uppercase tracking-widest hover:bg-on-surface hover:text-white transition-all"
              >
                Hủy bỏ
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
