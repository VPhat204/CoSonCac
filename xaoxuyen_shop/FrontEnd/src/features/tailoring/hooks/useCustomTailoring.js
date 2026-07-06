import { useState } from 'react';
import { useTailoring } from '../context/TailoringContext';
import message from '../../../utils/message';

export function useCustomTailoring() {
  const { submitTailoringRequest } = useTailoring();

  // Form states
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Nghệ Sĩ Tự Do');
  const [phone, setPhone] = useState('');
  const [artType, setArtType] = useState('Tuồng');
  const [character, setCharacter] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [chest, setChest] = useState('');
  const [shoulder, setShoulder] = useState('');
  
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (currentUser.role === 'admin') {
      message.warning("Tài khoản Quản trị viên chỉ có quyền xem sản phẩm, không thể đăng ký dịch vụ đo may.");
      return;
    }
    if (!fullName || !phone || !character) {
      message.warning("Vui lòng điền đầy đủ Họ tên, Số điện thoại và Nhân vật.");
      return;
    }

    const generatedId = `HVPT-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      await submitTailoringRequest({
        fullName,
        role,
        phone,
        artType,
        character,
        specialRequest,
        height,
        weight,
        chest,
        shoulder,
        orderId: generatedId,
        image: imagePreview
      });
      
      setOrderId(generatedId);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      message.error(err.message || 'Không thể gửi yêu cầu đo may lúc này. Vui lòng thử lại sau.');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        message.warning("File không được vượt quá 10MB.");
        return;
      }
      setImageFile(file);
      
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setImagePreview('');
      }
    }
  };

  const resetForm = () => {
    setFullName('');
    setRole('Nghệ Sĩ Tự Do');
    setPhone('');
    setArtType('Tuồng');
    setCharacter('');
    setSpecialRequest('');
    setHeight('');
    setWeight('');
    setChest('');
    setShoulder('');
    setImageFile(null);
    setImagePreview('');
    setSubmitted(false);
  };

  return {
    fullName,
    setFullName,
    role,
    setRole,
    phone,
    setPhone,
    artType,
    setArtType,
    character,
    setCharacter,
    specialRequest,
    setSpecialRequest,
    height,
    setHeight,
    weight,
    setWeight,
    chest,
    setChest,
    shoulder,
    setShoulder,
    submitted,
    setSubmitted,
    orderId,
    setOrderId,
    imageFile,
    setImageFile,
    imagePreview,
    setImagePreview,
    handleSubmit,
    handleFileChange,
    resetForm
  };
}
