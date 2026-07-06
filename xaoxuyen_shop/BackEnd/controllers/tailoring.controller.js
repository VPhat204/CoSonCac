const mailer = require('../utils/mailer');

exports.createRequest = async (req, res) => {
  const {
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
    orderId,
    image
  } = req.body;

  if (!fullName || !phone || !character) {
    return res.status(400).json({ message: 'Vui lòng cung cấp đầy đủ Họ tên, Số điện thoại và Vai diễn nhân vật.' });
  }

  try {
    // Send email using mailer utility
    await mailer.sendTailoringEmail({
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
      orderId,
      image
    });

    res.status(200).json({ 
      message: 'Gửi yêu cầu đo may thành công! Thông tin đã được gửi tới email hệ thống.',
      orderId 
    });
  } catch (error) {
    console.error('Lỗi khi xử lý yêu cầu đo may:', error);
    res.status(500).json({ message: 'Gửi yêu cầu thành công nhưng không thể gửi email lúc này.' });
  }
};
