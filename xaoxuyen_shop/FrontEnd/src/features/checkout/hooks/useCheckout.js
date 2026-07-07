import { useState, useEffect } from 'react';
import { checkoutService } from '../services/checkout.service';
import { useInfo } from '../../info/context/InfoContext';
import { useOrders } from '../../orders/context/OrdersContext';
import message from '../../../utils/message';

export function useCheckout() {
  const { fetchOrders } = useOrders();
  const { addresses } = useInfo();
  const [cartItems, setCartItems] = useState([]);
  
  // Delivery form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bank');
  
  const [selectedAddressId, setSelectedAddressId] = useState('new');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(items);
  }, []);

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
    }
  }, [addresses]);

  const handleAddressChange = (addressId) => {
    setSelectedAddressId(addressId);
    if (addressId === 'new') {
      setName('');
      setPhone('');
      setAddress('');
    } else {
      const addr = addresses.find(a => a.id === addressId);
      if (addr) {
        setName(addr.name);
        setPhone(addr.phone);
        setAddress(addr.address);
      }
    }
  };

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
          price: item.price,
          size: item.size,
          material: item.material
        }))
      });

      setOrderId(response.orderCode);
      try {
        await fetchOrders();
      } catch (fetchErr) {
        console.error('Failed to auto-refresh order history:', fetchErr);
      }
      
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
    handlePlaceOrder,
    addresses,
    selectedAddressId,
    handleAddressChange
  };
}
