# 文本提取工具

一个用于从PDF文件和图像中提取文本的Web应用程序，使用OCR（光学字符识别）技术。

## 功能

- 从PDF文档中提取文本
- 使用OCR从图像中提取文本
- 简单直观的Web界面
- 支持多种图像格式（JPEG、PNG等）
- 支持中英文文本提取
- 一键复制提取的文本

## 技术栈

- **后端**: Node.js with Express
- **PDF文本提取**: pdf-parse
- **图像OCR**: Tesseract.js
- **图像处理**: Sharp
- **前端**: HTML, CSS, JavaScript
- **文件上传**: Multer

## 安装

1. 克隆仓库
2. 安装依赖:
   ```bash
   npm install
   ```

## 使用方法

1. 启动服务器:
   ```bash
   npm start
   ```
   
   开发模式（自动重启）:
   ```bash
   npm run dev
   ```

2. 打开浏览器并访问 `http://localhost:3000`

3. 上传PDF文件或图像以提取文本

## 测试

### API测试

项目包含多个测试脚本用于验证功能:

1. **PDF API测试**:
   ```bash
   node src/utils/testPdfApi.js <path-to-pdf-file>
   ```
   
   示例:
   ```bash
   node src/utils/testPdfApi.js node_modules/pdf-parse/test/data/01-valid.pdf
   ```

2. **PDF功能测试**:
   ```bash
   npm run test-pdf
   ```

3. **中文OCR测试**:
   ```bash
   npm run test-chinese
   ```

4. **单元测试**:
   ```bash
   npm test
   ```

### 测试文件

项目包含一些测试PDF文件，位于:
- `node_modules/pdf-parse/test/data/`

## GitHub 使用说明

### 推送代码到GitHub

由于项目包含 [.gitignore](file://e:/cursor%E9%A1%B9%E7%9B%AE/TO%20text/.gitignore) 文件，`node_modules` 目录不会被上传到GitHub，这有助于减少仓库大小。

#### 首次推送新仓库:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/your-repo-name.git
git push -u origin main
```

#### 如果仓库名称已存在:
如果您遇到"Note has already been taken"错误，请尝试以下解决方案:

1. **使用不同的仓库名称**:
   ```bash
   git remote add origin https://github.com/your-username/different-repo-name.git
   git push -u origin main
   ```

2. **推送到现有仓库**:
   ```bash
   git remote add origin https://github.com/your-username/existing-repo-name.git
   git push -u origin main
   ```

3. **强制推送（谨慎使用）**:
   ```bash
   git push -u origin main --force
   ```

### 克隆和设置

其他开发者可以克隆仓库并安装依赖:

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install
npm start
```

## API端点

- `POST /api/text/extract-pdf` - 从PDF文件中提取文本
- `POST /api/text/extract-image` - 使用OCR从图像中提取文本

## 工作原理

### PDF文本提取
应用程序使用`pdf-parse`库从PDF文件中提取文本内容。这适用于基于文本的PDF，并且可以从大多数标准PDF文档中提取文本。

### 图像文本提取
对于图像，应用程序使用Tesseract.js，这是一个纯JavaScript OCR库，可以从图像中识别各种语言的文本。

为了提高准确性，我们实施了以下图像处理技术：
- 灰度转换以减少颜色干扰
- 对比度增强以使文本更清晰
- 图像标准化以统一亮度和对比度
- 锐化处理以增强文本边缘
- 调整图像大小到合适的分辨率

## 中文OCR优化

为了提高中文文本的识别准确性，我们实施了以下优化：

### 语言包配置
- 使用简体中文语言包 (`chi_sim`)
- 同时支持英文 (`eng`)
- 语言组合: `chi_sim+eng`

### OCR参数优化
- 使用LSTM OCR引擎以提高准确性
- 自动页面分割模式
- 高DPI设置 (300 DPI)
- 保留单词间空格

### 图像预处理
- 灰度转换减少颜色干扰
- 对比度增强使文本更清晰
- 锐化处理增强文本边缘
- 尺寸调整到合适分辨率

## 提高OCR准确性的建议

### 图像质量要求
1. **分辨率**: 建议使用300 DPI或更高分辨率的图像
2. **对比度**: 确保文本与背景有良好的对比度
3. **清晰度**: 避免模糊或失焦的图像
4. **方向**: 保持文本正向，避免倾斜或旋转

### 推荐的图像类型
1. 扫描文档（黑白或灰度）
2. 清晰的屏幕截图
3. 高质量的文本照片
4. 打印文本的清晰图片

## 限制

- PDF提取仅适用于基于文本的PDF，不适用于扫描文档
- OCR准确性取决于图像质量
- 大文件可能需要更长的处理时间
- 手写文本识别准确性较低

## 未来改进

- 支持更多文件格式
- OCR语言选择
- 批量处理多个文件
- 改进的UI/UX
- 下载提取的文本为文件
- 更高级的图像预处理技术
- 繁体中文支持
- OCR置信度评分显示