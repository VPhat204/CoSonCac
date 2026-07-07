const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import Routes
const authRoutes        = require('./routes/auth.routes');
const productRoutes     = require('./routes/product.routes');
const orderRoutes       = require('./routes/order.routes');
const notificationRoutes = require('./routes/notification.routes');
const tailoringRoutes   = require('./routes/tailoring.routes');
const addressRoutes     = require('./routes/address.routes');
const settingsRoutes    = require('./routes/settings.routes');

const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static serving for uploads with fallback redirect for missing files
app.use('/uploads', (req, res, next) => {
  const filePath = path.join(__dirname, 'uploads', req.path);
  if (fs.existsSync(filePath) && fs.lstatSync(filePath).isFile()) {
    return express.static(path.join(__dirname, 'uploads'))(req, res, next);
  }
  // Redirect missing images to a premium traditional clothing/textile placeholder
  res.redirect('https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=600&auto=format&fit=crop');
});

// Route Mounts
app.use('/api/auth',          authRoutes);
app.use('/api/products',      productRoutes);
app.use('/api/orders',        orderRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/tailoring',     tailoringRoutes);
app.use('/api/addresses',     addressRoutes);
app.use('/api/settings',      settingsRoutes);

// Root Endpoint (Health check & welcome)
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'Hồn Việt Phục Trang - Cổ Phong Các REST APIs',
    status: 'Running',
    version: '1.0.0',
    timestamp: new Date()
  });
});

// Handling 404 Endpoint errors
app.use((req, res) => {
  res.status(404).json({ message: 'Lỗi 404: Endpoint yêu cầu không tồn tại!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled System Error:', err.message);
  res.status(500).json({ message: 'Lỗi hệ thống nghiêm trọng xảy ra trên máy chủ!' });
});

// Launch Server
app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(` Server is starting up at port: ${PORT}           `);
  console.log(` Access API: http://localhost:${PORT}/api        `);
  console.log(`=================================================`);
});