# 文本提取测试说明

## 测试脚本

项目包含多个测试脚本来验证PDF和图像文本提取功能：

### PDF测试脚本

1. **testPdfApi.js** - 测试PDF API端点
   ```bash
   node src/utils/testPdfApi.js <path-to-pdf-file>
   ```

2. **pdfTest.js** - 基本PDF功能测试
   ```bash
   npm run test-pdf
   ```

3. **textExtractor.test.js** - 单元测试
   ```bash
   npm test
   ```

### 图像测试脚本

1. **chineseOcrTest.js** - 中文OCR测试
   ```bash
   npm run test-chinese
   ```

## 改进措施

为了提高图像中文本提取的准确性，我们实施了以下改进：

1. **优化OCR配置**：
   - 使用PSM.AUTO模式进行自动页面分割
   - 启用自动反转和方向纠正
   - 设置更高的DPI值以提高识别精度

2. **图像预处理**：
   - 转换为灰度图以减少颜色干扰
   - 增加对比度以使文本更清晰
   - 标准化图像以统一亮度和对比度
   - 锐化处理以增强文本边缘
   - 调整图像大小到合适的分辨率

3. **文本后处理**：
   - 清理多余的空白字符
   - 优化文本输出格式

## 测试建议

为了获得最佳的OCR效果，请尝试以下类型的图像：

1. **高对比度图像**：黑白分明的文本图像
2. **清晰的分辨率**：建议300 DPI或更高
3. **正向文本**：避免倾斜或旋转的文本
4. **标准字体**：常用字体比艺术字体更容易识别

## 支持的图像格式

- JPEG
- PNG
- GIF
- BMP
- TIFF

## 故障排除

如果OCR结果不准确，请尝试：

1. 确保图像清晰且文本可读
2. 尝试裁剪图像只保留文本区域
3. 调整图像亮度和对比度
4. 使用更高分辨率的图像

## 测试文件

项目包含一些测试文件，可用于验证功能：

### PDF测试文件
- `node_modules/pdf-parse/test/data/01-valid.pdf` - 包含技术文档内容
- `node_modules/pdf-parse/test/data/02-valid.pdf` - 另一个PDF文件
- `node_modules/pdf-parse/test/data/04-valid.pdf` - 另一个PDF文件

### 创建测试PDF
如果需要创建测试PDF文件，可以：
1. 使用在线PDF创建工具
2. 使用Microsoft Word或其他办公软件导出为PDF
3. 使用扫描仪创建PDF文档

## API测试

要测试API端点，请确保：

1. 服务器正在运行 (`npm start` 或 `npm run dev`)
2. 使用正确的multipart/form-data格式发送文件
3. 文件大小不超过配置的限制 (默认50MB)
4. 文件类型为支持的格式 (PDF或图像格式)