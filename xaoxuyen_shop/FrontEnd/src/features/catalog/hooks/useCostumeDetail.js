import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { catalogService } from '../services/catalog.service';
import { useCatalogContext } from '../context/CatalogContext';
import { useCartContext } from '../../cart/context/CartContext';
import message from '../../../utils/message';

export function useCostumeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useCatalogContext();
  const { addToCart } = useCartContext();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [showToast, setShowToast] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const isFavorite = wishlist.some(item => product && item.id === product.id);

  useEffect(() => {
    async function fetchProductAndReviews() {
      try {
        setLoading(true);
        const data = await catalogService.getProduct(id);
        setProduct(data);
        
        // Fetch reviews
        try {
          const reviewList = await catalogService.getReviews(id);
          setReviews(reviewList);
        } catch (rErr) {
          console.error('Không thể tải đánh giá:', rErr);
        }

        if (data.sizes && data.sizes.length > 0) {
          setSelectedSize(data.sizes[0]);
        } else {
          setSelectedSize('M');
        }
      } catch (err) {
        console.error('Không thể lấy chi tiết bảo vật:', err.message);
        message.error('Lỗi khi tải chi tiết sản phẩm: ' + err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProductAndReviews();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (currentUser.role === 'admin') {
      message.warning("Tài khoản Quản trị viên chỉ có quyền xem sản phẩm, không thể thực hiện giao dịch mua sắm.");
      return;
    }
    
    const mainImg = product.images?.find(img => img.is_main === 1) || product.images?.[0] || {};
    addToCart(product, selectedSize, quantity, mainImg.image_url);

    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleToggleWishlist = () => {
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!currentUser || !currentUser.id) {
      message.warning('Vui lòng đăng nhập để lưu sản phẩm vào danh sách yêu thích.');
      navigate('/login');
      return;
    }

    const added = toggleWishlist(product);
    if (added) {
      message.success('Đã thêm vào danh sách yêu thích.');
    } else {
      message.success('Đã xóa khỏi danh sách yêu thích.');
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (!currentUser.id) {
      message.warning('Vui lòng đăng nhập để gửi đánh giá.');
      return;
    }

    // Check if this account already reviewed this product in the current reviews state
    const hasAlreadyReviewed = reviews.some(review => review.user_id === currentUser.id);
    if (hasAlreadyReviewed) {
      message.warning('Tài khoản của bạn đã đánh giá sản phẩm này rồi.');
      return;
    }

    if (!newComment.trim()) {
      message.warning('Vui lòng nhập nội dung nhận xét.');
      return;
    }

    try {
      setSubmittingReview(true);
      await catalogService.submitReview(id, {
        rating: newRating,
        comment: newComment
      });

      message.success('Cảm ơn bạn đã gửi đánh giá!');
      setNewComment('');
      
      // Reload reviews
      const updatedProduct = await catalogService.getProduct(id);
      setProduct(updatedProduct);

      const reviewList = await catalogService.getReviews(id);
      setReviews(reviewList);
    } catch (err) {
      message.error(err.message || 'Gửi đánh giá thất bại.');
    } finally {
      setSubmittingReview(false);
    }
  };

  return {
    id,
    product,
    loading,
    selectedSize,
    setSelectedSize,
    quantity,
    setQuantity,
    showToast,
    setShowToast,
    isFavorite,
    reviews,
    newRating,
    setNewRating,
    newComment,
    setNewComment,
    submittingReview,
    handleAddToCart,
    handleToggleWishlist,
    handleSubmitReview
  };
}
