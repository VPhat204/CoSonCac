import { useState, useEffect } from 'react';
import { adminService } from '../services/admin.service';
import message from '../../../utils/message';

export function useAdminInventory() {
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  
  // Form states
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Tuồng');
  const [formMaterial, setFormMaterial] = useState('');
  const [formStock, setFormStock] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formWarning, setFormWarning] = useState(5);
  const [formImageBase64, setFormImageBase64] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormImageBase64(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  async function loadInventory() {
    try {
      const data = await adminService.getInventoryItems();
      const formatted = data.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category_name || 'Khác',
        material: p.material || 'Gấm thêu',
        stock: p.total_stock !== undefined ? p.total_stock : 0,
        price: parseFloat(p.price),
        warning: (p.total_stock !== undefined ? p.total_stock : 0) <= 5,
        image: p.main_image ? (p.main_image.startsWith('http') || p.main_image.startsWith('data:') ? p.main_image : `http://localhost:5000/uploads/${p.main_image}`) : null
      }));
      setItems(formatted);
    } catch (err) {
      console.error('Không thể tải kho hàng:', err.message);
      message.error("Lỗi khi tải dữ liệu kho hàng: " + err.message);
    }
  }

  useEffect(() => {
    loadInventory();
  }, []);

  const deleteItem = async (itemId) => {
    message.confirm(
      'Xác nhận xóa bảo vật này khỏi kho lưu trữ?',
      async () => {
        try {
          await adminService.deleteProduct(itemId);
          message.success('Đã xóa sản phẩm thành công!');
          loadInventory();
        } catch (err) {
          message.error('Lỗi khi xóa sản phẩm: ' + err.message);
        }
      }
    );
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!formName || !formMaterial || !formStock || !formPrice) return;

    try {
      const slug = formName.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') + '-' + Date.now();
      const imagesArr = formImageBase64 ? [{ imageUrl: formImageBase64, isMain: true }] : [];
      await adminService.createProduct({
        name: formName,
        slug: slug,
        categoryId: formCategory === 'Tuồng' ? 1 : formCategory === 'Chèo' ? 2 : 3,
        price: parseFloat(formPrice),
        material: formMaterial,
        description: `Phục trang ${formCategory} cao cấp chế tác thủ công`,
        images: imagesArr,
        variants: [
          { colorId: 1, sizeId: 1, stock: parseInt(formStock) }
        ]
      });
      message.success("Đã thêm phục trang mới vào cơ sở dữ liệu thành công!");
      setShowModal(false);
      setFormName('');
      setFormMaterial('');
      setFormStock('');
      setFormPrice('');
      setFormImageBase64('');
      loadInventory();
    } catch (err) {
      console.error('Không thể thêm sản phẩm:', err.message);
      message.error('Thêm sản phẩm thất bại: ' + err.message);
    }
  };

  const totalItems = items.length;
  const lowStockItems = items.filter(i => i.stock <= 5).length;

  return {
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
  };
}
