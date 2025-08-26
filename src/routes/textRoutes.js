const express = require('express');
const { extractTextFromPDF, extractTextFromImage } = require('../controllers/textController');
const multer = require('multer');
const config = require('../config/config');

const router = express.Router();

// Configure multer for file uploads with size limits
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: config.upload.maxFileSize
  }
});

// Route for PDF text extraction
router.post('/extract-pdf', upload.single('pdf'), extractTextFromPDF);

// Route for image text extraction
router.post('/extract-image', upload.single('image'), extractTextFromImage);

module.exports = router;