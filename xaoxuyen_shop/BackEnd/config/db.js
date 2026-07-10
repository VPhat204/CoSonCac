const mysql = require('mysql2/promise');
require('dotenv').config();

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'xaoxuyen_shop',
  port: process.env.DB_PORT || 3306,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000
});

pool.on('error', (err) => {
  console.error('Database pool error:', err.message);
});

// Test connection on launch
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('Successfully connected to MySQL database: ' + (process.env.DB_NAME || 'xaoxuyen_shop'));
    
    // Create product_reviews table if it does not exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS product_reviews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        user_id INT NOT NULL,
        rating INT NOT NULL,
        comment TEXT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    
    // Create shipping_addresses table if it does not exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS shipping_addresses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        receiver_name VARCHAR(255) NOT NULL,
        receiver_phone VARCHAR(20) NOT NULL,
        province VARCHAR(100) NOT NULL,
        address_detail TEXT NOT NULL,
        label ENUM('home', 'office', 'other') NOT NULL DEFAULT 'home',
        is_default TINYINT(1) NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Create system_settings table if it does not exist
    await connection.query(`
      CREATE TABLE IF NOT EXISTS system_settings (
        setting_key VARCHAR(100) PRIMARY KEY,
        setting_value TEXT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    const defaultSettings = [
      ['store_name', 'Cổ Phong Các - Atelier Nghệ thuật'],
      ['phone', '+84 901 234 567'],
      ['email', 'lienhe@cophongcac.vn'],
      ['address', '123 Đường Nghệ Thuật, Phường Bến Thành, Quận 1, TP. HCM'],
      ['bank_name', 'Vietcombank (VCB)'],
      ['account_number', '1012345678'],
      ['account_holder', 'NGUYEN VAN A'],
      ['momo_enabled', '1'],
      ['vnpay_enabled', '0'],
      ['new_order_email', '1'],
      ['low_stock_email', '1'],
      ['new_user_email', '0'],
      ['browser_push', '1']
    ];

    for (const [key, val] of defaultSettings) {
      await connection.query(
        'INSERT IGNORE INTO system_settings (setting_key, setting_value) VALUES (?, ?)',
        [key, val]
      );
    }
    
    // Add size column to order_items if it does not exist
    try {
      await connection.query(`
        ALTER TABLE order_items 
        ADD COLUMN size VARCHAR(20) NULL
      `);
      console.log('Successfully added size column to order_items table.');
    } catch (err) {
      if (!err.message.includes('Duplicate column name') && !err.message.includes('already exists')) {
        console.error('Migration error adding size column:', err.message);
      }
    }

    // Add material column to order_items if it does not exist
    try {
      await connection.query(`
        ALTER TABLE order_items 
        ADD COLUMN material VARCHAR(100) NULL
      `);
      console.log('Successfully added material column to order_items table.');
    } catch (err) {
      if (!err.message.includes('Duplicate column name') && !err.message.includes('already exists')) {
        console.error('Migration error adding material column:', err.message);
      }
    }
    
    connection.release();
  } catch (error) {
    console.error('CRITICAL: Failed to connect to MySQL database!');
    console.error('Error Details:', error.message);
    console.error('Make sure your local MySQL server is running, or verify .env configuration.');
  }
}

testConnection();

module.exports = pool;
