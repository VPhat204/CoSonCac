const express = require('express');
const router  = express.Router();
const { getSettings, updateSettings, resetSettings } = require('../controllers/settings.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

// Tất cả routes đều yêu cầu đăng nhập
router.get(   '/',       authenticateToken, getSettings);
router.put(   '/',       authenticateToken, updateSettings);
router.post(  '/reset',  authenticateToken, resetSettings);

module.exports = router;
