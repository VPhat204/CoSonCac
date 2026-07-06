const fs = require('fs');
const path = require('path');

let nodemailer;
try {
  nodemailer = require('nodemailer');
} catch (e) {
  console.warn('WARNING: nodemailer is not installed. Emails will be logged to console and BackEnd/logs/emails.log');
}

exports.sendTailoringEmail = async (data) => {
  const emailContent = `
=========================================
YÊU CẦU ĐO MAY MỚI - HỒN VIỆT PHỤC TRANG
=========================================
Mã số hồ sơ: ${data.orderId}
Họ tên Nghệ sĩ: ${data.fullName}
Vai trò biểu diễn: ${data.role}
Số điện thoại: ${data.phone}
Loại hình nghệ thuật: ${data.artType}
Nhân vật / Hình tượng: ${data.character}
Yêu cầu đặc biệt: ${data.specialRequest || 'Không có'}

THÔNG SỐ ĐO ƯỚC TÍNH:
- Chiều cao: ${data.height || 'Chưa cung cấp'} cm
- Cân nặng: ${data.weight || 'Chưa cung cấp'} kg
- Vòng ngực: ${data.chest || 'Chưa cung cấp'} cm
- Chiều dài vai: ${data.shoulder || 'Chưa cung cấp'} cm
=========================================
`;

  // Write to log file
  try {
    const logDir = path.join(__dirname, '../logs');
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    fs.appendFileSync(
      path.join(logDir, 'emails.log'),
      `[${new Date().toISOString()}] ${emailContent}\n`
    );
  } catch (err) {
    console.error('Lỗi ghi log email:', err.message);
  }

  console.log('--- EMAIL GỬI ĐẾN phettpeo160@gmail.com ---');
  console.log(emailContent);
  console.log('-------------------------------------------');

  if (nodemailer && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const mailOptions = {
      from: `"Hồn Việt Phục Trang" <${process.env.SMTP_USER}>`,
      to: 'phettpeo160@gmail.com',
      subject: `[Đo May Cổ Phục] Yêu cầu từ nghệ sĩ ${data.fullName} - Mã số ${data.orderId}`,
      text: emailContent,
      html: `
        <div style="font-family: 'Times New Roman', Times, serif; font-size: 16px; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #d4af37; padding: 20px; background-color: #fdfbf7;">
          <h2 style="color: #800000; text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 10px; margin-top: 0;">YÊU CẦU ĐO MAY MỚI - HỒN VIỆT PHỤC TRANG</h2>
          <p>Kính chào hệ thống,</p>
          <p>Hệ thống vừa nhận được một yêu cầu đo may mới từ nghệ sĩ <strong>${data.fullName}</strong>. Dưới đây là thông tin chi tiết:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold; width: 40%;">Mã số hồ sơ</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0; color: #800000; font-weight: bold;">${data.orderId}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Họ tên Nghệ sĩ</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0;">${data.fullName}</td>
            </tr>
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Vai trò</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0;">${data.role}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Số điện thoại</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0;">${data.phone}</td>
            </tr>
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Loại hình nghệ thuật</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0;">${data.artType}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Nhân vật / Hình tượng</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0;">${data.character}</td>
            </tr>
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Yêu cầu đặc biệt</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-style: italic;">${data.specialRequest || 'Không có'}</td>
            </tr>
          </table>

          <h3 style="color: #800000; border-bottom: 1px solid #e0d0b0; padding-bottom: 5px;">Thông Số Số Đo</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Chiều cao</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${data.height || 'Chưa cung cấp'} cm</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Cân nặng</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${data.weight || 'Chưa cung cấp'} kg</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Vòng ngực</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${data.chest || 'Chưa cung cấp'} cm</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Chiều dài vai</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${data.shoulder || 'Chưa cung cấp'} cm</td>
            </tr>
          </table>

          <p style="font-size: 12px; color: #666; text-align: center; margin-top: 30px; border-top: 1px solid #e0d0b0; padding-top: 10px;">
            Hệ thống gửi thư tự động Hồn Việt Phục Trang. Vui lòng liên hệ với nghệ sĩ trong vòng 24 giờ.
          </p>
        </div>
      `,
      attachments: data.image ? [
        {
          filename: 'ban_ve_tham_khao.jpg',
          path: data.image
        }
      ] : []
    };

    return transporter.sendMail(mailOptions);
  }
};
