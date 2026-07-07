const mysql = require('mysql2/promise');
require('dotenv').config({ path: './.env' });

const CREATE_OTPS_TABLE = `
  CREATE TABLE IF NOT EXISTS user_otps (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL,
      otp_code VARCHAR(10) NOT NULL,
      otp_type VARCHAR(50) NOT NULL,
      expires_at TIMESTAMP NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
`;

const CREATE_SESSIONS_TABLE = `
  CREATE TABLE IF NOT EXISTS user_sessions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      token_hash VARCHAR(255) NOT NULL UNIQUE,
      device VARCHAR(255) NOT NULL,
      location VARCHAR(255) NOT NULL,
      ip_address VARCHAR(50) NOT NULL,
      is_active TINYINT(1) DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      last_active_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
`;

const CREATE_DEACTIVATION_TABLE = `
  CREATE TABLE IF NOT EXISTS deactivation_requests (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      reason TEXT NOT NULL,
      status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
`;

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: { rejectUnauthorized: false }
  });

  console.log('Kết nối database thành công:', process.env.DB_NAME);

  await conn.query(CREATE_OTPS_TABLE);
  console.log('[1/3] Tạo bảng user_otps thành công.');

  await conn.query(CREATE_SESSIONS_TABLE);
  console.log('[2/3] Tạo bảng user_sessions thành công.');

  await conn.query(CREATE_DEACTIVATION_TABLE);
  console.log('[3/3] Tạo bảng deactivation_requests thành công.');

  await conn.end();
  console.log('Migration bảo mật hoàn thành!');
})().catch(err => {
  console.error('MIGRATION BẢO MẬT THẤT BẠI:', err.message);
  process.exit(1);
});
