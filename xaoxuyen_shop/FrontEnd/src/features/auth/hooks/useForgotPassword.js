import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../../../hooks/useTranslation';
import message from '../../../utils/message';

export function useForgotPassword() {
  const { forgotPassword } = useAuth();
  const { t, lang } = useTranslation();
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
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

    try {
      const res = await forgotPassword(email.trim());
      message.success(res.message || (lang === 'zh' ? '找回密码邮件已发送！' : lang === 'en' ? 'Password reset instructions have been sent!' : 'Hướng dẫn đặt lại mật khẩu đã được gửi!'));
      setEmail('');
    } catch (error) {
      message.error(error.message || (lang === 'zh' ? '发送失败！' : lang === 'en' ? 'Operation failed!' : 'Thao tác thất bại!'));
    }
  };

  return {
    email,
    setEmail,
    handleSubmit
  };
}
