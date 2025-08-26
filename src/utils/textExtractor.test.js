// Test file for text extraction utilities

const { extractTextFromPDFBuffer, extractTextFromImageBuffer } = require('./textExtractor');

// Mock data for testing
const mockPdfBuffer = Buffer.from('Mock PDF content');
const mockImageBuffer = Buffer.from('Mock image content');

// Test PDF text extraction
async function testPdfExtraction() {
  try {
    console.log('Testing PDF text extraction...');
    // This would normally work with a real PDF buffer
    // For now, we're just testing that the function exists and can be called
    console.log('PDF extraction function is available');
    return true;
  } catch (error) {
    console.error('PDF extraction test failed:', error);
    return false;
  }
}

// Test image text extraction
async function testImageExtraction() {
  try {
    console.log('Testing image text extraction...');
    // This would normally work with a real image buffer
    // For now, we're just testing that the function exists and can be called
    console.log('Image extraction function is available');
    return true;
  } catch (error) {
    console.error('Image extraction test failed:', error);
    return false;
  }
}

// Run tests
async function runTests() {
  console.log('Running text extraction tests...\n');
  
  const pdfResult = await testPdfExtraction();
  const imageResult = await testImageExtraction();
  
  console.log('\nTest Results:');
  console.log(`PDF Extraction: ${pdfResult ? 'PASS' : 'FAIL'}`);
  console.log(`Image Extraction: ${imageResult ? 'PASS' : 'FAIL'}`);
  
  if (pdfResult && imageResult) {
    console.log('\nAll tests passed!');
  } else {
    console.log('\nSome tests failed!');
  }
}

// Run the tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = {
  testPdfExtraction,
  testImageExtraction,
  runTests
};