const express = require('express');
const router = express.Router();
const addressController = require('../controllers/address.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

// Routes for address management
router.get('/', authenticateToken, addressController.getAllAddresses);
router.post('/', authenticateToken, addressController.createAddress);
router.put('/:id', authenticateToken, addressController.updateAddress);
router.delete('/:id', authenticateToken, addressController.deleteAddress);
router.put('/:id/default', authenticateToken, addressController.setDefaultAddress);

module.exports = router;
