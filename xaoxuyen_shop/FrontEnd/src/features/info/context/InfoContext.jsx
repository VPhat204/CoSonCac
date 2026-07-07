import React, { createContext, useContext, useState, useEffect } from 'react';
import { infoService } from '../services/info.service';

const InfoContext = createContext();

export function InfoProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState(null);
  const [addresses, setAddresses] = useState([]);

  // Load profile from API
  const fetchProfile = async () => {
    setProfileLoading(true);
    setProfileError(null);
    try {
      const data = await infoService.getProfile();
      setProfile(data);
      return data;
    } catch (err) {
      setProfileError(err.message || 'Cannot load profile');
      console.error('Không thể lấy thông tin hồ sơ:', err.message);
    } finally {
      setProfileLoading(false);
    }
  };

  // Update profile
  const updateProfile = async (profileData) => {
    const updated = await infoService.updateProfile(profileData);
    
    // Update local storage user details
    const currentStorageUser = JSON.parse(localStorage.getItem('user') || '{}');
    const updatedUser = {
      ...currentStorageUser,
      fullName: profileData.fullName,
      phone: profileData.phone,
      gender: profileData.gender,
      dateOfBirth: profileData.dateOfBirth,
      address: profileData.address,
      avatar: profileData.avatar,
    };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    window.dispatchEvent(new Event('storage'));
    
    // Update state
    setProfile(prev => ({
      ...prev,
      ...profileData
    }));
    
    return updated;
  };

  // Fetch addresses from backend API
  const fetchAddresses = async () => {
    try {
      const data = await infoService.getAddresses();
      setAddresses(data);
    } catch (err) {
      console.error('Không thể lấy danh sách địa chỉ:', err.message);
    }
  };

  const createAddress = async (addressData) => {
    await infoService.createAddress(addressData);
    await fetchAddresses();
  };

  const updateAddress = async (id, addressData) => {
    await infoService.updateAddress(id, addressData);
    await fetchAddresses();
  };

  const deleteAddress = async (id) => {
    await infoService.deleteAddress(id);
    await fetchAddresses();
  };

  const setDefaultAddress = async (id) => {
    await infoService.setDefaultAddress(id);
    await fetchAddresses();
  };

  useEffect(() => {
    const loadData = () => {
      const token = localStorage.getItem('token');
      if (token) {
        fetchProfile();
        fetchAddresses();
      } else {
        // Chưa đăng nhập → không cần fetch, reset về null
        setProfile(null);
        setAddresses([]);
        setProfileLoading(false);
      }
    };

    // Load ngay khi mount
    loadData();

    // Lắng nghe sự kiện đăng nhập/đăng xuất để re-fetch
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, []);

  return (
    <InfoContext.Provider value={{
      profile,
      profileLoading,
      profileError,
      fetchProfile,
      updateProfile,
      addresses,
      fetchAddresses,
      createAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress
    }}>
      {children}
    </InfoContext.Provider>
  );
}

export function useInfo() {
  const context = useContext(InfoContext);
  if (!context) {
    throw new Error('useInfo must be used within an InfoProvider');
  }
  return context;
}
