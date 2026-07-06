import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import message from '../../../utils/message';

export function useRegister() {
  const navigate = useNavigate();
  const { register } = useAuth();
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
    if (!fullName || !email || !password || !phone) {
      message.warning('Vui lòng điền đầy đủ các thông tin bắt buộc.');
      return;
    }
    if (password !== confirmPassword) {
      message.warning('Mật khẩu và xác nhận mật khẩu không trùng khớp.');
      return;
    }
    if (!termsAccepted) {
      message.warning('Bạn phải đồng ý với Điều khoản dịch vụ để tiếp tục.');
      return;
    }

    try {
      await register({
        fullName,
        email,
        password,
        phone,
      });
      message.success('Đăng ký thành công! Hãy đăng nhập để tiếp tục.');
      navigate('/login');
    } catch (error) {
      message.error(error.message || 'Đăng ký thất bại!');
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
