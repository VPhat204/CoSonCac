import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInfo } from '../context/InfoContext';
import { useAuth } from '../../auth/context/AuthContext';
import message from '../../../utils/message';

export function useUserProfile() {
  const navigate = useNavigate();
  const { profile, profileLoading, updateProfile } = useInfo();
  const { logout } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [address, setAddress] = useState('');
  const [gender, setGender] = useState('male');
  const [avatar, setAvatar] = useState('');
  const [role, setRole] = useState('customer');
  const fileInputRef = useRef(null);

  // Sync state when profile is loaded/updated
  useEffect(() => {
    if (profile) {
      setName(profile.fullName || '');
      setEmail(profile.email || '');
      setPhone(profile.phone || '');
      if (profile.dateOfBirth) {
        setBirthdate(profile.dateOfBirth.split('T')[0]);
      }
      setAddress(profile.address || '');
      setGender(profile.gender || 'male');
      setAvatar(profile.avatar || '');
      setRole(profile.role || 'customer');
    }
  }, [profile]);

  // Also get initial role from localStorage just in case
  useEffect(() => {
    const data = localStorage.getItem('user');
    if (data) {
      setRole(JSON.parse(data).role || 'customer');
    }
  }, []);

  const handleCameraClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await updateProfile({
        fullName: name,
        phone,
        gender,
        dateOfBirth: birthdate,
        address,
        avatar
      });
      message.success("Đã lưu thông tin hồ sơ nghệ sĩ thành công!");
    } catch (error) {
      message.error("Lưu thông tin thất bại: " + error.message);
    }
  };

  return {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    birthdate,
    setBirthdate,
    address,
    setAddress,
    gender,
    setGender,
    avatar,
    setAvatar,
    role,
    fileInputRef,
    profileLoading,
    handleCameraClick,
    handleFileChange,
    handleLogout,
    handleSaveProfile
  };
}
