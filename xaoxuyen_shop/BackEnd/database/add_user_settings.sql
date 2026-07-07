-- ─────────────────────────────────────────────────────────────────────────────
-- Migration: Thêm bảng user_settings
-- Chạy file này trên database đã có sẵn (không cần drop & recreate toàn bộ).
-- ─────────────────────────────────────────────────────────────────────────────
USE xaoxuyen_shop;

CREATE TABLE IF NOT EXISTS user_settings (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    user_id         INT          NOT NULL UNIQUE,

    -- Giao diện
    theme           ENUM('light','dark','auto') NOT NULL DEFAULT 'light',
    font_size       ENUM('small','medium','large') NOT NULL DEFAULT 'medium',
    language        VARCHAR(10)  NOT NULL DEFAULT 'vi',

    -- Thông báo
    notif_order_updates  TINYINT(1) NOT NULL DEFAULT 1,
    notif_promotions     TINYINT(1) NOT NULL DEFAULT 0,
    notif_new_products   TINYINT(1) NOT NULL DEFAULT 1,
    notif_system_alerts  TINYINT(1) NOT NULL DEFAULT 1,
    notif_email_digest   TINYINT(1) NOT NULL DEFAULT 0,
    notif_sms            TINYINT(1) NOT NULL DEFAULT 0,

    -- Bảo mật
    two_fa_enabled  TINYINT(1)   NOT NULL DEFAULT 0,

    -- Quyền riêng tư
    priv_profile_public    TINYINT(1) NOT NULL DEFAULT 1,
    priv_activity_log      TINYINT(1) NOT NULL DEFAULT 1,
    priv_data_collection   TINYINT(1) NOT NULL DEFAULT 0,
    priv_third_party       TINYINT(1) NOT NULL DEFAULT 0,

    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tạo bản ghi cài đặt mặc định cho các user đã tồn tại
INSERT IGNORE INTO user_settings (user_id)
SELECT id FROM users;

SELECT 'Migration hoàn thành: bảng user_settings đã được tạo.' AS result;
