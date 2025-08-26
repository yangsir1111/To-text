// 中文OCR测试脚本

const Tesseract = require('tesseract.js');
const fs = require('fs');
const path = require('path');

async function testChineseOCR() {
  try {
    console.log('开始测试中文OCR功能...');
    
    // 注意：在实际测试中，您可以在这里加载真实的图像文件
    console.log('Tesseract.js中文OCR配置:');
    console.log('- 语言包: chi_sim+eng');
    console.log('- OCR引擎: LSTM_ONLY');
    console.log('- 页面分割模式: AUTO');
    
    console.log('\n中文OCR测试配置完成');
    console.log('请上传包含中文的图像文件进行实际测试');
    console.log('\n推荐的测试图像要求:');
    console.log('- 高对比度的简体中文文本');
    console.log('- 分辨率300 DPI或更高');
    console.log('- 清晰、无模糊的文本');
    console.log('- 文本方向正确（正向）');
    
  } catch (error) {
    console.error('中文OCR测试失败:', error);
  }
}

// 如果直接运行此脚本，则执行测试
if (require.main === module) {
  testChineseOCR();
}

module.exports = testChineseOCR;