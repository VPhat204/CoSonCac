const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth.middleware');

// Public auth endpoints
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/login/verify-otp', authController.loginVerifyOTP);

// Private profile endpoints
router.get('/profile', authenticateToken, authController.getProfile);
router.put('/profile', authenticateToken, authController.updateProfile);

// Security & Sessions endpoints
router.post('/change-password/request-otp', authenticateToken, authController.requestChangePasswordOTP);
router.post('/change-password/verify-otp', authenticateToken, authController.verifyChangePasswordOTP);
router.get('/sessions', authenticateToken, authController.getUserSessions);
router.delete('/sessions/:sessionId', authenticateToken, authController.deleteUserSession);
router.post('/deactivate-request', authenticateToken, authController.requestDeactivate);

// Admin user management endpoints
router.get('/admin/users', authenticateToken, authorizeAdmin, authController.getAllUsersAdmin);
router.put('/admin/users/:id/status', authenticateToken, authorizeAdmin, authController.toggleUserStatusAdmin);
router.put('/admin/users/:id/role', authenticateToken, authorizeAdmin, authController.changeUserRoleAdmin);
router.put('/admin/users/:id', authenticateToken, authorizeAdmin, authController.updateUserAdmin);
router.get('/admin/deactivation-requests', authenticateToken, authorizeAdmin, authController.getDeactivationRequestsAdmin);
router.put('/admin/deactivation-requests/:id', authenticateToken, authorizeAdmin, authController.handleDeactivationRequestAdmin);

module.exports = router;
