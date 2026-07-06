const express = require('express');
const router = express.Router();
const tailoringController = require('../controllers/tailoring.controller');
const { authenticateToken } = require('../middleware/auth.middleware');

router.post('/', authenticateToken, tailoringController.createRequest);

module.exports = router;
