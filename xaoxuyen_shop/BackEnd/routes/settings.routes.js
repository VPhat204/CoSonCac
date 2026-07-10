const express = require('express');
const router  = express.Router();
const { 
  getSettings, 
  updateSettings, 
  resetSettings,
  getSystemSettings,
  updateSystemSettings
} = require('../controllers/settings.controller');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth.middleware');

// Cấu hình hệ thống (Public / Admin)
router.get(   '/system', getSystemSettings);
router.put(   '/system', authenticateToken, authorizeAdmin, updateSystemSettings);

// Tất cả routes cá nhân bên dưới đều yêu cầu đăng nhập
router.get(   '/',       authenticateToken, getSettings);
router.put(   '/',       authenticateToken, updateSettings);
router.post(  '/reset',  authenticateToken, resetSettings);

module.exports = router;
