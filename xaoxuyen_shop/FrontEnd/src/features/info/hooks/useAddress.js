import { useState } from 'react';
import { useInfo } from '../context/InfoContext';
import message from '../../../utils/message';

export function useAddress() {
  const { 
    addresses, 
    createAddress, 
    updateAddress, 
    deleteAddress: apiDeleteAddress, 
    setDefaultAddress: apiSetDefaultAddress 
  } = useInfo();
  
  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formProvince, setFormProvince] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formLabel, setFormLabel] = useState('home');
  const [formIsDefault, setFormIsDefault] = useState(false);

  const openAddModal = () => {
    setEditingAddress(null);
    setFormName('');
    setFormPhone('');
    setFormProvince('');
    setFormAddress('');
    setFormLabel('home');
    setFormIsDefault(false);
    setShowModal(true);
  };

  const openEditModal = (address) => {
    setEditingAddress(address);
    setFormName(address.name);
    setFormPhone(address.phone);
    setFormProvince(address.province);
    setFormAddress(address.address);
    setFormLabel(address.label || 'home');
    setFormIsDefault(address.isDefault);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formName || !formPhone || !formProvince || !formAddress) {
      message.warning('Vui lòng điền đầy đủ thông tin.');
      return;
    }

    try {
      const addressData = {
        name: formName,
        phone: formPhone,
        province: formProvince,
        address: formAddress,
        label: formLabel,
        isDefault: formIsDefault
      };

      if (editingAddress) {
        await updateAddress(editingAddress.id, addressData);
        message.success('Cập nhật địa chỉ thành công!');
      } else {
        await createAddress(addressData);
        message.success('Thêm địa chỉ mới thành công!');
      }
      setShowModal(false);
    } catch (err) {
      message.error('Lỗi khi lưu địa chỉ: ' + err.message);
    }
  };

  const deleteAddress = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa địa chỉ này?')) {
      try {
        await apiDeleteAddress(id);
        message.success('Xóa địa chỉ thành công!');
      } catch (err) {
        message.error('Lỗi khi xóa địa chỉ: ' + err.message);
      }
    }
  };

  const setDefaultAddress = async (id) => {
    try {
      await apiSetDefaultAddress(id);
      message.success('Đã đặt địa chỉ mặc định!');
    } catch (err) {
      message.error('Lỗi khi đặt địa chỉ mặc định: ' + err.message);
    }
  };

  return {
    addresses,
    showModal,
    setShowModal,
    editingAddress,
    formName,
    setFormName,
    formPhone,
    setFormPhone,
    formProvince,
    setFormProvince,
    formAddress,
    setFormAddress,
    formLabel,
    setFormLabel,
    formIsDefault,
    setFormIsDefault,
    openAddModal,
    openEditModal,
    handleSubmit,
    deleteAddress,
    setDefaultAddress
  };
}
