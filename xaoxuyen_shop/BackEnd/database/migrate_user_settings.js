const mysql  = require('mysql2/promise');
require('dotenv').config({ path: './.env' });

const CREATE_TABLE = `
  CREATE TABLE IF NOT EXISTS user_settings (
      id              INT AUTO_INCREMENT PRIMARY KEY,
      user_id         INT          NOT NULL UNIQUE,
      theme           ENUM('light','dark','auto') NOT NULL DEFAULT 'light',
      font_size       ENUM('small','medium','large') NOT NULL DEFAULT 'medium',
      language        VARCHAR(10)  NOT NULL DEFAULT 'vi',
      notif_order_updates  TINYINT(1) NOT NULL DEFAULT 1,
      notif_promotions     TINYINT(1) NOT NULL DEFAULT 0,
      notif_new_products   TINYINT(1) NOT NULL DEFAULT 1,
      notif_system_alerts  TINYINT(1) NOT NULL DEFAULT 1,
      notif_email_digest   TINYINT(1) NOT NULL DEFAULT 0,
      notif_sms            TINYINT(1) NOT NULL DEFAULT 0,
      two_fa_enabled       TINYINT(1) NOT NULL DEFAULT 0,
      priv_profile_public  TINYINT(1) NOT NULL DEFAULT 1,
      priv_activity_log    TINYINT(1) NOT NULL DEFAULT 1,
      priv_data_collection TINYINT(1) NOT NULL DEFAULT 0,
      priv_third_party     TINYINT(1) NOT NULL DEFAULT 0,
      created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )
`;

(async () => {
  const conn = await mysql.createConnection({
    host:     process.env.DB_HOST,
    port:     Number(process.env.DB_PORT),
    user:     process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: { rejectUnauthorized: false },
  });

  console.log('Ket noi DB thanh cong:', process.env.DB_NAME);

  await conn.query(CREATE_TABLE);
  console.log('[1/2] Bang user_settings da duoc tao (hoac da ton tai).');

  const [r] = await conn.query(
    'INSERT IGNORE INTO user_settings (user_id) SELECT id FROM users'
  );
  console.log(`[2/2] Seed: ${r.affectedRows} ban ghi duoc them vao user_settings.`);

  await conn.end();
  console.log('Migration hoan thanh!');
})().catch(err => {
  console.error('MIGRATION THAT BAI:', err.message);
  process.exit(1);
});
