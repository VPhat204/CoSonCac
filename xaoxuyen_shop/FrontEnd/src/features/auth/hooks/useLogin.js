import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { verifyLoginOTP } from '../../info/api/securityApi';
import { loadAppearanceForUser } from '../../info/hooks/useAppearance';
import { useTranslation } from '../../../hooks/useTranslation';
import message from '../../../utils/message';

export function useLogin() {
  const navigate  = useNavigate();
  const { login } = useAuth();
  const { t, lang } = useTranslation();

  const [identity,     setIdentity]     = useState('');
  const [password,     setPassword]     = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // ── Trạng thái OTP 2FA ─────────────────────────────────────────────────────
  const [otpStep,  setOtpStep]  = useState(false);   // true = đang chờ OTP
  const [otpEmail, setOtpEmail] = useState('');
  const [otpCode,  setOtpCode]  = useState('');
  const [otpLoading, setOtpLoading] = useState(false);

  // ── Bước 1: Đăng nhập thường ──────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identity.trim()) {
      message.warning(t('auth.validation.identityRequired'));
      return;
    }

    // Validate Identity format (Email or Phone number)
    if (identity.includes('@')) {
      const emailRegex = /^[a-zA-Z0-9.]+@gmail\.com$/;
      if (!emailRegex.test(identity.trim())) {
        message.warning(t('auth.validation.emailGmailOnly'));
        return;
      }
    } else {
      const phoneRegex = /^[0-9+]{9,12}$/;
      if (!phoneRegex.test(identity.trim())) {
        message.warning(t('auth.validation.phoneInvalid'));
        return;
      }
    }

    if (!password) {
      message.warning(t('auth.validation.passwordRequired'));
      return;
    }
    if (password.length < 8) {
      message.warning(t('auth.validation.passwordMin'));
      return;
    }

    try {
      const data = await login(identity.trim(), password);

      // Server trả requireOtp = true nếu 2FA đang bật
      if (data.requireOtp) {
        setOtpEmail(data.email);
        setOtpStep(true);
        message.success(lang === 'zh' ? '验证码已发送至您的邮箱！' : lang === 'en' ? 'OTP code has been sent to your email!' : 'Mã OTP đã được gửi về Email của bạn!');
        return;
      }

      message.success(lang === 'zh' ? '登录成功！' : lang === 'en' ? 'Login successful!' : 'Đăng nhập thành công!');
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      message.error(error.message || (lang === 'zh' ? '登录失败！' : lang === 'en' ? 'Login failed!' : 'Đăng nhập thất bại!'));
    }
  };

  // ── Bước 2: Xác minh OTP 2FA ─────────────────────────────────────────────
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (!otpCode || otpCode.length !== 6) {
      message.warning(t('auth.validation.phoneInvalid')); // fallback warning helper for OTP structure
      return;
    }
    setOtpLoading(true);
    try {
      const data = await verifyLoginOTP(otpEmail, otpCode);

      // Lưu token + user vào localStorage (giống flow đăng nhập thường)
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.dispatchEvent(new Event('storage'));

      // Áp dụng settings giao diện ngay lập tức
      loadAppearanceForUser().catch(() => {});

      message.success('Đăng nhập thành công!');
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      message.error(error.message || 'Mã OTP không chính xác hoặc đã hết hạn!');
    } finally {
      setOtpLoading(false);
    }
  };

  const cancelOtp = () => {
    setOtpStep(false);
    setOtpCode('');
    setOtpEmail('');
  };

  return {
    identity, setIdentity,
    password, setPassword,
    showPassword, setShowPassword,
    handleSubmit,
    // 2FA OTP
    otpStep, otpEmail,
    otpCode, setOtpCode,
    otpLoading,
    handleVerifyOTP,
    cancelOtp,
  };
}
