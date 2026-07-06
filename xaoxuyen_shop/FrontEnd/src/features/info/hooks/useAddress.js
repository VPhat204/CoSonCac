import { useState } from 'react';
import { useInfo } from '../context/InfoContext';
import message from '../../../utils/message';

export function useAddress() {
  const { addresses, saveAddresses } = useInfo();
  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formProvince, setFormProvince] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formIsDefault, setFormIsDefault] = useState(false);

  const openAddModal = () => {
    setEditingAddress(null);
    setFormName('');
    setFormPhone('');
    setFormProvince('');
    setFormAddress('');
    setFormIsDefault(false);
    setShowModal(true);
  };

  const openEditModal = (address) => {
    setEditingAddress(address);
    setFormName(address.name);
    setFormPhone(address.phone);
    setFormProvince(address.province);
    setFormAddress(address.address);
    setFormIsDefault(address.isDefault);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formName || !formPhone || !formProvince || !formAddress) {
      message.warning('Vui lòng điền đầy đủ thông tin.');
      return;
    }

    let newAddresses;
    if (editingAddress) {
      // Edit existing
      newAddresses = addresses.map(addr =>
        addr.id === editingAddress.id
          ? { ...addr, name: formName, phone: formPhone, province: formProvince, address: formAddress, isDefault: formIsDefault }
          : { ...addr, isDefault: addr.isDefault && !formIsDefault ? false : addr.isDefault }
      );
    } else {
      // Add new
      const newAddress = {
        id: Date.now(),
        name: formName,
        phone: formPhone,
        province: formProvince,
        address: formAddress,
        isDefault: formIsDefault
      };
      newAddresses = formIsDefault
        ? addresses.map(addr => ({ ...addr, isDefault: false }))
        : addresses;
      newAddresses = [...newAddresses, newAddress];
    }

    saveAddresses(newAddresses);
    setShowModal(false);
  };

  const deleteAddress = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa địa chỉ này?')) {
      const newAddresses = addresses.filter(addr => addr.id !== id);
      saveAddresses(newAddresses);
    }
  };

  const setDefaultAddress = (id) => {
    const newAddresses = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    }));
    saveAddresses(newAddresses);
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
    formIsDefault,
    setFormIsDefault,
    openAddModal,
    openEditModal,
    handleSubmit,
    deleteAddress,
    setDefaultAddress
  };
}
