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

  // Load addresses from localStorage
  const loadAddresses = () => {
    const stored = JSON.parse(localStorage.getItem('addresses') || '[]');
    if (stored.length === 0) {
      const mockAddresses = [
        {
          id: 1,
          name: 'Nguyễn Minh Tuấn',
          phone: '(+84) 901 234 567',
          address: '45 Tràng Tiền, Phường Tràng Tiền, Quận Hoàn Kiếm, TP. Hà Nội',
          province: 'Hà Nội',
          isDefault: true
        },
        {
          id: 2,
          name: 'Lê Thị Ngọc Mai',
          phone: '(+84) 988 765 432',
          address: '120 Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
          province: 'TP. Hồ Chí Minh',
          isDefault: false
        },
        {
          id: 3,
          name: 'Văn phòng Hồn Việt',
          phone: '(+84) 24 3333 4444',
          address: 'Tòa nhà Heritage, 15 Đào Duy Từ, Quận Hoàn Kiếm, TP. Hà Nội',
          province: 'Hà Nội',
          isDefault: false
        }
      ];
      setAddresses(mockAddresses);
      localStorage.setItem('addresses', JSON.stringify(mockAddresses));
    } else {
      setAddresses(stored);
    }
  };

  const saveAddressesState = (newAddresses) => {
    setAddresses(newAddresses);
    localStorage.setItem('addresses', JSON.stringify(newAddresses));
  };

  useEffect(() => {
    fetchProfile();
    loadAddresses();
  }, []);

  return (
    <InfoContext.Provider value={{
      profile,
      profileLoading,
      profileError,
      fetchProfile,
      updateProfile,
      addresses,
      saveAddresses: saveAddressesState,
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
