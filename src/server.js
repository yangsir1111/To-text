const express = require('express');
const cors = require('cors');
const path = require('path');
const textRoutes = require('./routes/textRoutes');
const config = require('./config/config');

const app = express();
const PORT = config.server.port;

// 增加超时设置以处理大文件
app.use((req, res, next) => {
  // 设置请求超时为5分钟
  req.setTimeout(5 * 60 * 1000);
  // 设置响应超时为5分钟
  res.setTimeout(5 * 60 * 1000);
  next();
});

// CORS configuration
app.use(cors({
  origin: true, // Reflect the request origin
  credentials: true // Include credentials
}));

app.use(express.json({ limit: '50mb' })); // 增加JSON大小限制
app.use(express.urlencoded({ extended: true, limit: '50mb' })); // 增加URL编码大小限制
app.use('/public', express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/text', textRoutes);

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Export for Vercel
module.exports = app;

// Only start server if this file is run directly
if (require.main === module) {
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Access the application at http://localhost:${PORT}`);
  });
  
  // Handle server errors
  server.on('error', (error) => {
    console.error('Server error:', error);
  });
}