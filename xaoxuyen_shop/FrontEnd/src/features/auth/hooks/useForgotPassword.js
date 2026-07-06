import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import message from '../../../utils/message';

export function useForgotPassword() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      message.warning('Vui lòng nhập địa chỉ email.');
      return;
    }

    try {
      const res = await forgotPassword(email);
      message.success(res.message || 'Hướng dẫn đặt lại mật khẩu đã được gửi!');
      setEmail('');
    } catch (error) {
      message.error(error.message || 'Thao tác thất bại!');
    }
  };

  return {
    email,
    setEmail,
    handleSubmit
  };
}
