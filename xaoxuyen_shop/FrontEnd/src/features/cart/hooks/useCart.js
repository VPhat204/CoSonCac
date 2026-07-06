import { useState, useEffect } from 'react';
import { useCartContext } from '../context/CartContext';
import { cartService } from '../services/cart.service';
import message from '../../../utils/message';

export function useCart() {
  const {
    cartItems,
    setCartItems,
    updateQuantity,
    deleteItem,
    clearCart
  } = useCartContext();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  // Shipping details form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bank');

  useEffect(() => {
    async function loadProfile() {
      try {
        const profile = await cartService.getProfile();
        if (profile) {
          setName(profile.fullName || '');
          setPhone(profile.phone || '');
          setAddress(profile.address || '');
        }
      } catch (err) {
        console.log('Chưa đăng nhập hoặc không lấy được profile để tự động điền.');
      }
    }
    loadProfile();
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping
  const total = subtotal + shipping;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      message.warning('Vui lòng điền đầy đủ thông tin giao hàng.');
      return;
    }
    if (cartItems.length === 0) {
      message.warning('Giỏ hàng đang trống.');
      return;
    }

    try {
      const response = await cartService.placeOrder({
        receiverName: name,
        receiverPhone: phone,
        receiverAddress: address,
        totalAmount: total,
        paymentMethod,
        note: notes,
        items: cartItems.map((item) => ({
          productId: item.id,
          productName: item.name,
          productImage: item.image,
          quantity: item.quantity,
          price: item.price,
        })),
      });

      setOrderId(response.orderCode || `OD-${Date.now()}`);
      clearCart();
      setIsCheckoutOpen(false);
      setShowSuccessModal(true);
    } catch (error) {
      console.error('Lỗi khi đặt hàng:', error);
      message.error(error.message || 'Đặt hàng thất bại. Vui lòng thử lại.');
    }
  };

  return {
    cartItems,
    setCartItems,
    isCheckoutOpen,
    setIsCheckoutOpen,
    showSuccessModal,
    setShowSuccessModal,
    orderId,
    setOrderId,
    name,
    setName,
    phone,
    setPhone,
    address,
    setAddress,
    notes,
    setNotes,
    paymentMethod,
    setPaymentMethod,
    updateQuantity,
    deleteItem,
    subtotal,
    shipping,
    total,
    handlePlaceOrder
  };
}
