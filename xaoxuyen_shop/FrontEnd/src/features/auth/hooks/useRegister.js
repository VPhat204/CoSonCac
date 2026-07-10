import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../../../hooks/useTranslation';
import message from '../../../utils/message';

export function useRegister() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t, lang } = useTranslation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate Full Name
    if (!fullName.trim()) {
      message.warning(t('auth.validation.nameRequired'));
      return;
    }
    if (fullName.trim().length < 2) {
      message.warning(t('auth.validation.nameMin'));
      return;
    }
    const nameRegex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝàáâãèéêìíòóôõùúýĂăĐđĨĩŨũƠơƯưẠ-ỹ\s]+$/;
    if (!nameRegex.test(fullName.trim())) {
      message.warning(t('auth.validation.nameInvalid'));
      return;
    }

    // Validate Email
    if (!email.trim()) {
      message.warning(t('auth.validation.emailRequired'));
      return;
    }
    const emailRegex = /^[a-zA-Z0-9.]+@gmail\.com$/;
    if (!emailRegex.test(email.trim())) {
      message.warning(t('auth.validation.emailGmailOnly'));
      return;
    }

    // Validate Phone Number
    if (!phone.trim()) {
      message.warning(t('auth.validation.phoneRequired'));
      return;
    }
    const phoneRegex = /^[0-9+]{9,12}$/;
    if (!phoneRegex.test(phone.trim())) {
      message.warning(t('auth.validation.phoneInvalid'));
      return;
    }

    // Validate Password
    if (!password) {
      message.warning(t('auth.validation.passwordRequired'));
      return;
    }
    if (password.length < 8) {
      message.warning(t('auth.validation.passwordMin'));
      return;
    }

    // Validate Confirm Password
    if (password !== confirmPassword) {
      message.warning(t('auth.validation.passwordMismatch'));
      return;
    }

    // Validate Terms Accepted
    if (!termsAccepted) {
      message.warning(t('auth.validation.termsRequired'));
      return;
    }

    try {
      await register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        phone: phone.trim(),
      });
      message.success(lang === 'zh' ? '注册成功！请登录。' : lang === 'en' ? 'Registration successful! Please login.' : 'Đăng ký thành công! Hãy đăng nhập để tiếp tục.');
      navigate('/login');
    } catch (error) {
      message.error(error.message || (lang === 'zh' ? '注册失败！' : lang === 'en' ? 'Registration failed!' : 'Đăng ký thất bại!'));
    }
  };

  return {
    fullName,
    setFullName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    termsAccepted,
    setTermsAccepted,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    handleSubmit
  };
}
