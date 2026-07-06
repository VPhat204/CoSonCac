import { useState, useEffect } from 'react';
import { checkoutService } from '../services/checkout.service';
import message from '../../../utils/message';

export function useCheckout() {
  const [cartItems, setCartItems] = useState([]);
  
  // Delivery form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bank');
  
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(items);

    // Pre-fill fields from user profile if logged in
    async function loadProfile() {
      try {
        const profile = await checkoutService.getProfile();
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
  const shipping = subtotal > 0 ? 50000 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      message.warning("Vui lòng điền đầy đủ thông tin giao hàng.");
      return;
    }

    try {
      const response = await checkoutService.placeOrder({
        receiverName: name,
        receiverPhone: phone,
        receiverAddress: address,
        totalAmount: total,
        paymentMethod: paymentMethod,
        note: notes,
        items: cartItems.map(item => ({
          productId: item.id,
          productName: item.name,
          productImage: item.image,
          quantity: item.quantity,
          price: item.price
        }))
      });

      setOrderId(response.orderCode);
      
      // Clear cart from localStorage
      localStorage.removeItem('cart');
      window.dispatchEvent(new Event('storage'));
      
      setShowSuccessModal(true);
    } catch (error) {
      message.error("Độ lỗi thanh toán: " + error.message);
    }
  };

  return {
    cartItems,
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
    showSuccessModal,
    setShowSuccessModal,
    orderId,
    subtotal,
    shipping,
    total,
    handlePlaceOrder
  };
}
