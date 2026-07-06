import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCatalogContext } from '../context/CatalogContext';
import { useCartContext } from '../../cart/context/CartContext';
import { catalogService } from '../services/catalog.service';
import message from '../../../utils/message';

export function useWishlist() {
  const navigate = useNavigate();
  const { wishlist, loadWishlist, removeFromWishlist } = useCatalogContext();
  const { addToCart } = useCartContext();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!token || !currentUser.id) {
      message.warning('Vui lòng đăng nhập để xem danh sách sản phẩm yêu thích.');
      navigate('/login');
      return;
    }
    loadWishlist();
  }, [navigate, loadWishlist]);

  const handleAddToCart = async (item) => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      if (currentUser.role === 'admin') {
        message.warning("Tài khoản Quản trị viên chỉ có quyền xem sản phẩm, không thể thực hiện giao dịch mua sắm.");
        return;
      }

      // Fetch the full product details to get current price, size, material
      const product = await catalogService.getProduct(item.id);
      if (!product) {
        message.error('Không tìm thấy thông tin sản phẩm.');
        return;
      }

      const defaultSize = (product.sizes && product.sizes.length > 0) ? product.sizes[0] : 'M';
      const mainImg = product.images?.find(img => img.is_main === 1) || product.images?.[0] || {};
      
      addToCart(product, defaultSize, 1, mainImg.image_url);
      removeFromWishlist(item.id);
      message.success('Đã thêm sản phẩm vào giỏ hàng!');
    } catch (err) {
      console.error(err);
      message.error('Lỗi khi thêm sản phẩm vào giỏ hàng: ' + err.message);
    }
  };

  return {
    wishlist,
    removeFromWishlist,
    handleAddToCart
  };
}
