const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth.middleware');

// Customer order routes
router.post('/', authenticateToken, orderController.createOrder);
router.get('/history', authenticateToken, orderController.getUserOrders);
router.put('/:id/cancel', authenticateToken, orderController.cancelOrder);

// Admin order routes
router.get('/admin/dashboard-stats', authenticateToken, authorizeAdmin, orderController.getDashboardStats);
router.get('/admin', authenticateToken, authorizeAdmin, orderController.getAllOrders);
router.put('/admin/:id', authenticateToken, authorizeAdmin, orderController.updateOrderStatus);
router.post('/admin/:id/send-email', authenticateToken, authorizeAdmin, orderController.sendOrderStatusEmailManual);

module.exports = router;
