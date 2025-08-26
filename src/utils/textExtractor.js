// Utility functions for text extraction

/**
 * Extract text from a PDF buffer
 * @param {Buffer} pdfBuffer - The PDF file buffer
 * @returns {Promise<string>} - Extracted text
 */
async function extractTextFromPDFBuffer(pdfBuffer) {
  try {
    const pdfParse = require('pdf-parse');
    const data = await pdfParse(pdfBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`Failed to extract text from PDF: ${error.message}`);
  }
}

/**
 * Extract text from an image buffer using OCR
 * @param {Buffer} imageBuffer - The image file buffer
 * @returns {Promise<string>} - Extracted text
 */
async function extractTextFromImageBuffer(imageBuffer) {
  try {
    const Tesseract = require('tesseract.js');
    const { data: { text } } = await Tesseract.recognize(
      imageBuffer,
      'eng',
      {
        logger: info => console.log(`OCR Progress: ${info.progress}`)
      }
    );
    return text;
  } catch (error) {
    throw new Error(`Failed to extract text from image: ${error.message}`);
  }
}

module.exports = {
  extractTextFromPDFBuffer,
  extractTextFromImageBuffer
};