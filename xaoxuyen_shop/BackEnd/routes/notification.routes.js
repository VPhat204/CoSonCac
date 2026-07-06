const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth.middleware');

// User notifications routes
router.get('/', authenticateToken, notificationController.getUserNotifications);
router.put('/:id/read', authenticateToken, notificationController.markAsRead);

// Admin-trigger system notifications
router.post('/', authenticateToken, authorizeAdmin, notificationController.createNotification);

module.exports = router;
