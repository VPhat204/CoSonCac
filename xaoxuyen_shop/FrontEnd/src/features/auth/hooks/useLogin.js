import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { verifyLoginOTP } from '../../info/api/securityApi';
import { loadAppearanceForUser } from '../../info/hooks/useAppearance';
import message from '../../../utils/message';

export function useLogin() {
  const navigate  = useNavigate();
  const { login } = useAuth();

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
    if (!identity || !password) {
      message.warning('Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    try {
      const data = await login(identity, password);

      // Server trả requireOtp = true nếu 2FA đang bật
      if (data.requireOtp) {
        setOtpEmail(data.email);
        setOtpStep(true);
        message.success('Mã OTP đã được gửi về Email của bạn!');
        return;
      }

      message.success('Đăng nhập thành công!');
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      message.error(error.message || 'Đăng nhập thất bại!');
    }
  };

  // ── Bước 2: Xác minh OTP 2FA ─────────────────────────────────────────────
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (!otpCode || otpCode.length !== 6) {
      message.warning('Vui lòng nhập mã OTP gồm 6 chữ số.');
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
