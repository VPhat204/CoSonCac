import { useState, useEffect } from 'react';
import { useCartContext } from '../context/CartContext';
import { cartService } from '../services/cart.service';
import { useInfo } from '../../info/context/InfoContext';
import { useOrders } from '../../orders/context/OrdersContext';
import message from '../../../utils/message';

export function useCart() {
  const { fetchOrders } = useOrders();
  const { addresses } = useInfo();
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
  const [selectedAddressId, setSelectedAddressId] = useState('new');

  // Pre-fill fields when addresses are loaded/changed
  useEffect(() => {
    if (addresses && addresses.length > 0) {
      const defaultAddr = addresses.find(a => a.isDefault) || addresses[0];
      setSelectedAddressId(defaultAddr.id);
      setName(defaultAddr.name);
      setPhone(defaultAddr.phone);
      setAddress(defaultAddr.address);
    } else {
      setSelectedAddressId('new');
      
      // Fallback to profile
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
    }
  }, [addresses]);

  const handleAddressChange = (addressId) => {
    if (addressId === 'new') {
      message.confirm(
        "Bạn có chắc chắn muốn nhập địa chỉ giao hàng mới?",
        () => {
          setSelectedAddressId('new');
          setName('');
          setPhone('');
          setAddress('');
        }
      );
    } else {
      const addr = addresses.find(a => a.id === addressId);
      if (addr) {
        message.confirm(
          `Bạn có chắc chắn muốn thay đổi địa chỉ giao hàng sang: ${addr.name} - ${addr.address}?`,
          () => {
            setSelectedAddressId(addressId);
            setName(addr.name);
            setPhone(addr.phone);
            setAddress(addr.address);
          }
        );
      }
    }
  };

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
          size: item.size,
          material: item.material,
        })),
      });

      setOrderId(response.orderCode || `OD-${Date.now()}`);
      try {
        await fetchOrders();
      } catch (fetchErr) {
        console.error('Failed to auto-refresh order history:', fetchErr);
      }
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
    handlePlaceOrder,
    addresses,
    selectedAddressId,
    handleAddressChange
  };
}
