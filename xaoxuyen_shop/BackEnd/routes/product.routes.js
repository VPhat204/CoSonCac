const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth.middleware');

// Public catalog routes
router.get('/categories', productController.getCategories);
router.get('/', productController.getAllProducts);
router.get('/detail/:slug', productController.getProductBySlug);
router.get('/:id', productController.getProductById);
router.get('/:id/reviews', productController.getProductReviews);
router.post('/:id/reviews', authenticateToken, productController.createProductReview);

// Admin only routes
router.post('/', authenticateToken, authorizeAdmin, productController.createProduct);
router.put('/:id', authenticateToken, authorizeAdmin, productController.updateProduct);
router.delete('/:id', authenticateToken, authorizeAdmin, productController.deleteProduct);

module.exports = router;
