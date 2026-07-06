const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth.middleware');

// Public auth endpoints
router.post('/register', authController.register);
router.post('/login', authController.login);

// Private profile endpoints
router.get('/profile', authenticateToken, authController.getProfile);
router.put('/profile', authenticateToken, authController.updateProfile);

// Admin user management endpoints
router.get('/admin/users', authenticateToken, authorizeAdmin, authController.getAllUsersAdmin);
router.put('/admin/users/:id/status', authenticateToken, authorizeAdmin, authController.toggleUserStatusAdmin);
router.put('/admin/users/:id/role', authenticateToken, authorizeAdmin, authController.changeUserRoleAdmin);
router.put('/admin/users/:id', authenticateToken, authorizeAdmin, authController.updateUserAdmin);

module.exports = router;
