import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import message from '../../../utils/message';

export function useLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identity || !password) {
      message.warning("Vui lòng nhập đầy đủ thông tin.");
      return;
    }
    
    try {
      const data = await login(identity, password);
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

  return {
    identity,
    setIdentity,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    handleSubmit
  };
}
