// Application configuration

const config = {
  // Server configuration
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || '0.0.0.0'  // Changed from localhost to 0.0.0.0 for cloud deployment
  },
  
  // File upload configuration
  upload: {
    // Maximum file size (in bytes) - 50MB (增加到50MB以处理大文件)
    maxFileSize: 50 * 1024 * 1024,
    
    // Accepted file types
    acceptedFileTypes: {
      pdf: ['application/pdf'],
      image: ['image/jpeg', 'image/png', 'image/gif', 'image/bmp', 'image/tiff']
    }
  },
  
  // OCR configuration
  ocr: {
    // Default language for OCR - 简体中文和英文
    defaultLanguage: 'chi_sim+eng',
    
    // OCR processing options - 专门针对中文优化
    options: {
      logger: info => console.log(`OCR进度: ${Math.round(info.progress * 100)}%`),
      tessedit_char_whitelist: '',
      preserve_interword_spaces: '1',
      tessedit_pageseg_mode: 1, // PSM.AUTO - 自动页面分割
      tessedit_ocr_engine_mode: 1, // OEM.LSTM_ONLY
      tessedit_do_invert: '1', // 自动反转
      tessedit_correct_orientation: '1', // 纠正方向
      dpi: 300, // 设置DPI以提高准确性
      classify_bln_numeric_mode: '0', // 关闭纯数字模式
      classify_debug_level: '0' // 关闭调试模式
    }
  }
};

module.exports = config;