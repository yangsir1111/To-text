const pdfParse = require('pdf-parse');
const Tesseract = require('tesseract.js');
const sharp = require('sharp');
const config = require('../config/config');

// Extract text from PDF
const extractTextFromPDF = async (req, res) => {
  try {
    if (!req.file) {
      console.log('No file received in request');
      return res.status(400).json({ error: '未上传PDF文件' });
    }

    console.log(`开始处理PDF文件，大小: ${req.file.size || req.file.buffer.length} 字节`);
    console.log(`文件 mimetype: ${req.file.mimetype}`);
    console.log(`文件 originalname: ${req.file.originalname}`);
    
    // Check if the file buffer is valid
    if (!req.file.buffer || req.file.buffer.length === 0) {
      console.log('File buffer is empty or invalid');
      return res.status(400).json({ error: '上传的PDF文件为空' });
    }
    
    console.log(`文件 buffer 大小: ${req.file.buffer.length} 字节`);
    
    const data = await pdfParse(req.file.buffer);
    console.log(`PDF处理完成，提取文本长度: ${data.text.length}`);
    console.log(`PDF元数据:`, data.info);
    console.log(`PDF页数:`, data.numpages);
    
    res.json({ text: data.text });
  } catch (error) {
    console.error('PDF文本提取错误:', error);
    // 提供更详细的错误信息
    const errorMessage = error.message || '未知错误';
    res.status(500).json({ 
      error: '无法从PDF提取文本: ' + errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// 图像预处理函数
const preprocessImage = async (buffer) => {
  try {
    // 使用sharp进行图像预处理
    const processedBuffer = await sharp(buffer)
      .grayscale() // 转换为灰度图
      .contrast(1.2) // 增加对比度
      .normalize() // 标准化
      .sharpen() // 锐化
      .resize({ width: 1200, height: 1200, fit: 'inside' }) // 调整大小以提高OCR准确性
      .toBuffer();
    
    return processedBuffer;
  } catch (error) {
    console.error('图像预处理错误:', error);
    return buffer; // 如果预处理失败，返回原始缓冲区
  }
};

// Extract text from image using OCR
const extractTextFromImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '未上传图像文件' });
    }

    console.log('开始图像预处理...');
    // 预处理图像
    const processedBuffer = await preprocessImage(req.file.buffer);
    console.log('图像预处理完成');
    
    console.log('开始OCR处理，语言设置:', config.ocr.defaultLanguage);
    // 使用Tesseract.js直接处理
    const { data: { text } } = await Tesseract.recognize(
      processedBuffer,
      config.ocr.defaultLanguage,
      config.ocr.options
    );
    console.log('OCR处理完成，提取文本长度:', text.length);
    
    // 清理文本（移除多余的空白字符）
    const cleanedText = text.replace(/\s+/g, ' ').trim();
    
    res.json({ text: cleanedText });
  } catch (error) {
    console.error('图像文本提取错误:', error);
    res.status(500).json({ error: '无法从图像提取文本: ' + error.message });
  }
};

module.exports = {
  extractTextFromPDF,
  extractTextFromImage
};