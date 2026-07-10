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

exports.sendOrderStatusEmail = async (email, orderData, newStatus) => {
  let statusText = '';
  switch (newStatus) {
    case 'confirmed': statusText = 'Đang chế tác'; break;
    case 'shipping': statusText = 'Đang vận chuyển'; break;
    case 'completed': statusText = 'Hoàn thành'; break;
    case 'cancelled': statusText = 'Đã hủy'; break;
    default: statusText = 'Chờ xác nhận';
  }

  const emailContent = `
=========================================
THÔNG BÁO TRẠNG THÁI ĐƠN HÀNG - HỒN VIỆT PHỤC TRANG
=========================================
Mã đơn hàng: #${orderData.order_code}
Khách hàng: ${orderData.receiver_name}
Số điện thoại: ${orderData.receiver_phone}
Địa chỉ nhận hàng: ${orderData.receiver_address}
Tổng giá trị đơn hàng: ${parseFloat(orderData.total_amount).toLocaleString('vi-VN')}đ
Phương thức thanh toán: ${orderData.payment_method === 'bank' ? 'Chuyển khoản ngân hàng' : 'Thanh toán khi nhận hàng (COD)'}

Trạng thái mới: ${statusText.toUpperCase()}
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
    console.error('Lỗi ghi log email trạng thái đơn hàng:', err.message);
  }

  console.log(`--- EMAIL GỬI ĐẾN ${email} ---`);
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
      to: email,
      subject: `[Đơn Hàng #${orderData.order_code}] Cập nhật trạng thái: ${statusText}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; font-size: 16px; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #d4af37; padding: 20px; background-color: #fdfbf7;">
          <h2 style="color: #800000; text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 10px; margin-top: 0;">CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG</h2>
          <p>Kính chào quý khách <strong>${orderData.receiver_name}</strong>,</p>
          <p>Cổ Phong Các - Hồn Việt Phục Trang xin thông báo đơn hàng của quý khách đã được cập nhật trạng thái mới.</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold; width: 40%;">Mã đơn hàng</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0; color: #800000; font-weight: bold;">#${orderData.order_code}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Trạng thái mới</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0; color: #008000; font-weight: bold; font-size: 18px;">${statusText}</td>
            </tr>
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Tổng tiền thanh toán</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">${parseFloat(orderData.total_amount).toLocaleString('vi-VN')}₫</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Địa chỉ giao hàng</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0;">${orderData.receiver_address}</td>
            </tr>
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 10px; border: 1px solid #e0d0b0; font-weight: bold;">Số điện thoại khách hàng</td>
              <td style="padding: 10px; border: 1px solid #e0d0b0;">${orderData.receiver_phone}</td>
            </tr>
          </table>

          <p>Mọi thắc mắc vui lòng liên hệ bộ phận hỗ trợ khách hàng để được giải đáp sớm nhất.</p>
          <p style="font-size: 12px; color: #666; text-align: center; margin-top: 30px; border-top: 1px solid #e0d0b0; padding-top: 10px;">
            Trân trọng cảm ơn quý khách đã tin chọn sản phẩm của chúng tôi.<br/>
            Hệ thống gửi thư tự động Hồn Việt Phục Trang.
          </p>
        </div>
      `
    };

    return transporter.sendMail(mailOptions);
  }
};

exports.sendOTPEmail = async (email, otpCode, type) => {
  const typeText = type === 'change_password' ? 'ĐỔI MẬT KHẨU' : 'ĐĂNG NHẬP XÁC THỰC 2 BƯỚC';
  const emailContent = `
=========================================
MÃ XÁC THỰC OTP - HỒN VIỆT PHỤC TRANG
=========================================
Yêu cầu: ${typeText}
Mã xác thực OTP của bạn là: ${otpCode}
Thời gian hiệu lực: 5 PHÚT.
Vui lòng không cung cấp mã này cho bất kỳ ai khác!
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
    console.error('Lỗi ghi log email OTP:', err.message);
  }

  console.log(`--- EMAIL OTP GỬI ĐẾN ${email} ---`);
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
      to: email,
      subject: `[OTP] Mã xác thực ${type === 'change_password' ? 'đổi mật khẩu' : 'đăng nhập'}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; font-size: 16px; color: #333; line-height: 1.6; max-width: 500px; margin: 0 auto; border: 1px solid #d4af37; padding: 20px; background-color: #fdfbf7;">
          <h2 style="color: #800000; text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 10px; margin-top: 0;">MÃ XÁC THỰC OTP</h2>
          <p>Kính chào quý khách,</p>
          <p>Hệ thống nhận được yêu cầu <strong>${typeText.toLowerCase()}</strong> từ tài khoản của bạn.</p>
          <p>Mã xác thực OTP của bạn là:</p>
          <div style="text-align: center; margin: 25px 0;">
            <span style="font-family: monospace; font-size: 32px; font-weight: bold; color: #800000; letter-spacing: 5px; background: #f0e6cf; padding: 10px 20px; border: 1px dashed #800000;">${otpCode}</span>
          </div>
          <p style="color: #a00000; font-weight: bold;">Mã này có hiệu lực trong vòng 5 phút.</p>
          <p>Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này hoặc liên hệ ngay với hỗ trợ của chúng tôi.</p>
          <p style="font-size: 12px; color: #666; text-align: center; margin-top: 30px; border-top: 1px solid #e0d0b0; padding-top: 10px;">
            Hệ thống gửi thư tự động Hồn Việt Phục Trang.
          </p>
        </div>
      `
    };

    return transporter.sendMail(mailOptions);
  }
};

exports.sendDeactivationAlertEmail = async (user, reason) => {
  const emailContent = `
=========================================
YÊU CẦU KHÓA TÀI KHOẢN MỚI
=========================================
Khách hàng yêu cầu: ${user.full_name} (ID: ${user.id})
Email: ${user.email}
Lý do: ${reason}
Thời gian gửi: ${new Date().toLocaleString('vi-VN')}
Vui lòng vào trang quản trị để phê duyệt hoặc từ chối yêu cầu này.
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
    console.error('Lỗi ghi log email yêu cầu khóa:', err.message);
  }

  console.log('--- EMAIL YÊU CẦU KHÓA GỬI ĐẾN phettpeo160@gmail.com ---');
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
      subject: `[Yêu cầu Khóa Tài Khoản] Từ khách hàng ${user.full_name}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; font-size: 16px; color: #333; line-height: 1.6; max-width: 500px; margin: 0 auto; border: 1px solid #d4af37; padding: 20px; background-color: #fdfbf7;">
          <h2 style="color: #800000; text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 10px; margin-top: 0;">YÊU CẦU KHÓA TÀI KHOẢN</h2>
          <p>Kính chào Admin,</p>
          <p>Hệ thống nhận được yêu cầu khóa tài khoản mới:</p>
          <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold; width: 35%;">Họ tên</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${user.full_name}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Email</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${user.email}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Lý do</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-style: italic;">${reason}</td>
            </tr>
          </table>
          <p>Vui lòng đăng nhập vào trang quản trị để xem xét và xử lý.</p>
          <p style="font-size: 12px; color: #666; text-align: center; margin-top: 30px; border-top: 1px solid #e0d0b0; padding-top: 10px;">
            Hệ thống gửi thư tự động Hồn Việt Phục Trang.
          </p>
        </div>
      `
    };

    return transporter.sendMail(mailOptions);
  }
};

exports.sendNewUserAdminEmail = async (adminEmail, user) => {
  const emailContent = `
=========================================
THÔNG BÁO: KHÁCH HÀNG ĐĂNG KÝ MỚI
=========================================
Họ tên khách hàng: ${user.full_name}
Email: ${user.email}
Số điện thoại: ${user.phone || 'Chưa cung cấp'}
Thời gian đăng ký: ${new Date().toLocaleString('vi-VN')}
=========================================
`;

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
    console.error('Lỗi ghi log email khách hàng mới:', err.message);
  }

  console.log(`--- EMAIL KHÁCH HÀNG MỚI GỬI ĐẾN ADMIN ${adminEmail} ---`);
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
      to: adminEmail,
      subject: `[Hồn Việt Phục Trang] Khách hàng mới đăng ký: ${user.full_name}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; font-size: 16px; color: #333; line-height: 1.6; max-width: 500px; margin: 0 auto; border: 1px solid #d4af37; padding: 20px; background-color: #fdfbf7;">
          <h2 style="color: #800000; text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 10px; margin-top: 0;">KHÁCH HÀNG ĐĂNG KÝ MỚI</h2>
          <p>Kính chào Nghệ nhân Quản trị,</p>
          <p>Hệ thống Hồn Việt Phục Trang vừa ghi nhận một tài khoản khách hàng mới đăng ký:</p>
          <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold; width: 35%;">Họ tên</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${user.full_name}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Email</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${user.email}</td>
            </tr>
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Số điện thoại</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${user.phone || 'Chưa cung cấp'}</td>
            </tr>
          </table>
          <p>Thông tin chi tiết đã được cập nhật vào cơ sở dữ liệu. Vui lòng vào trang quản trị để quản lý người dùng.</p>
          <p style="font-size: 12px; color: #666; text-align: center; margin-top: 30px; border-top: 1px solid #e0d0b0; padding-top: 10px;">
            Hệ thống gửi thư tự động Hồn Việt Phục Trang.
          </p>
        </div>
      `
    };
    return transporter.sendMail(mailOptions);
  }
};

exports.sendNewOrderAdminEmail = async (adminEmail, orderData, items) => {
  const itemsText = items.map(item => `- ${item.productName} (x${item.quantity}) - ${parseFloat(item.price).toLocaleString('vi-VN')}đ`).join('\n');
  
  const emailContent = `
=========================================
THÔNG BÁO: ĐƠN HÀNG MỚI ĐÃ ĐƯỢC ĐẶT
=========================================
Mã đơn hàng: #${orderData.order_code}
Khách hàng: ${orderData.receiver_name}
Số điện thoại: ${orderData.receiver_phone}
Địa chỉ nhận hàng: ${orderData.receiver_address}
Tổng giá trị đơn hàng: ${parseFloat(orderData.total_amount).toLocaleString('vi-VN')}đ
Phương thức thanh toán: ${orderData.payment_method === 'bank' ? 'Chuyển khoản ngân hàng' : 'Thanh toán khi nhận hàng (COD)'}

MẶT HÀNG ĐẶT:
${itemsText}
=========================================
`;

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
    console.error('Lỗi ghi log email đơn hàng mới cho admin:', err.message);
  }

  console.log(`--- EMAIL ĐƠN HÀNG MỚI GỬI ĐẾN ADMIN ${adminEmail} ---`);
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

    const itemsHtml = items.map(item => `
      <tr>
        <td style="padding: 8px; border: 1px solid #e0d0b0;">${item.productName}</td>
        <td style="padding: 8px; border: 1px solid #e0d0b0; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border: 1px solid #e0d0b0; text-align: right;">${parseFloat(item.price).toLocaleString('vi-VN')}₫</td>
      </tr>
    `).join('');

    const mailOptions = {
      from: `"Hồn Việt Phục Trang" <${process.env.SMTP_USER}>`,
      to: adminEmail,
      subject: `[ĐƠN HÀNG MỚI #${orderData.order_code}] Yêu cầu duyệt từ ${orderData.receiver_name}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; font-size: 16px; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #d4af37; padding: 20px; background-color: #fdfbf7;">
          <h2 style="color: #800000; text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 10px; margin-top: 0;">CÓ ĐƠN HÀNG MỚI CẦN DUYỆT</h2>
          <p>Kính chào Nghệ nhân Quản trị,</p>
          <p>Hệ thống vừa nhận được một đơn đặt hàng mới cần được xử lý:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold; width: 40%;">Mã đơn hàng</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0; color: #800000; font-weight: bold;">#${orderData.order_code}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Khách hàng</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${orderData.receiver_name}</td>
            </tr>
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Số điện thoại</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${orderData.receiver_phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Địa chỉ nhận hàng</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0;">${orderData.receiver_address}</td>
            </tr>
            <tr style="background-color: #f7f3e8;">
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Tổng tiền</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold; color: #800000;">${parseFloat(orderData.total_amount).toLocaleString('vi-VN')}₫</td>
            </tr>
          </table>

          <h3 style="color: #800000; border-bottom: 1px solid #e0d0b0; padding-bottom: 5px;">Chi Tiết Mặt Hàng</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <thead>
              <tr style="background-color: #f0e6cf;">
                <th style="padding: 8px; border: 1px solid #e0d0b0; text-align: left;">Sản phẩm</th>
                <th style="padding: 8px; border: 1px solid #e0d0b0; text-align: center;">SL</th>
                <th style="padding: 8px; border: 1px solid #e0d0b0; text-align: right;">Đơn giá</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <p>Kính mời Nghệ nhân Quản trị vào trang quản trị để xem và chuẩn bị hàng phục trang.</p>
          <p style="font-size: 12px; color: #666; text-align: center; margin-top: 30px; border-top: 1px solid #e0d0b0; padding-top: 10px;">
            Hệ thống gửi thư tự động Hồn Việt Phục Trang.
          </p>
        </div>
      `
    };
    return transporter.sendMail(mailOptions);
  }
};

exports.sendLowStockAdminEmail = async (adminEmail, product) => {
  const emailContent = `
=========================================
CẢNH BÁO KHO: SẢN PHẨM SẮP HẾT HÀNG
=========================================
Mã sản phẩm: #${product.id}
Tên sản phẩm: ${product.name}
Số lượng tồn kho còn lại: ${product.total_stock} sản phẩm.
Ngưỡng cảnh báo: Dưới 5 sản phẩm.
Vui lòng liên hệ nhà xưởng hoặc nghệ nhân đo may để nhập thêm hàng.
=========================================
`;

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
    console.error('Lỗi ghi log email cảnh báo tồn kho:', err.message);
  }

  console.log(`--- EMAIL CẢNH BÁO TỒN KHO GỬI ĐẾN ADMIN ${adminEmail} ---`);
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
      to: adminEmail,
      subject: `[CẢNH BÁO KHO HÀNG] Sản phẩm "${product.name}" sắp hết hàng`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; font-size: 16px; color: #333; line-height: 1.6; max-width: 500px; margin: 0 auto; border: 1px solid #ff4500; padding: 20px; background-color: #fdfbf7;">
          <h2 style="color: #ff4500; text-align: center; border-bottom: 2px solid #ff4500; padding-bottom: 10px; margin-top: 0;">CẢNH BÁO HÀNG TỒN KHO THẤP</h2>
          <p>Kính chào Nghệ nhân Quản trị,</p>
          <p>Hệ thống kho hàng ghi nhận sản phẩm sau đây có số lượng tồn kho giảm xuống dưới mức an toàn (5 sản phẩm):</p>
          <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
            <tr style="background-color: #ffe4e1;">
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold; width: 40%;">Sản phẩm</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold; color: #b22222;">${product.name} (ID: ${product.id})</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid #e0d0b0; font-weight: bold;">Tồn kho hiện tại</td>
              <td style="padding: 8px; border: 1px solid #e0d0b0; color: #b22222; font-weight: bold; font-size: 18px;">${product.total_stock} sản phẩm</td>
            </tr>
          </table>
          <p>Vui lòng tiến hành bổ sung hàng hóa hoặc cập nhật số lượng tồn kho trong trang quản trị để tránh gián đoạn dịch vụ phục trang biểu diễn.</p>
          <p style="font-size: 12px; color: #666; text-align: center; margin-top: 30px; border-top: 1px solid #e0d0b0; padding-top: 10px;">
            Hệ thống gửi thư tự động Hồn Việt Phục Trang.
          </p>
        </div>
      `
    };
    return transporter.sendMail(mailOptions);
  }
};

