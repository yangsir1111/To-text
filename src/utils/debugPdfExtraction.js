// Debug script for PDF extraction
const fs = require('fs');
const path = require('path');
const { extractTextFromPDFBuffer } = require('./textExtractor');

async function debugPdfExtraction() {
  console.log('PDF Extraction Debug Script');
  console.log('========================');
  
  try {
    // Try to extract text from a simple buffer to test the function
    console.log('Testing PDF extraction function with a simple buffer...');
    
    // Create a minimal PDF buffer (this won't contain text but will test the function)
    const simplePdfBuffer = Buffer.from('%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] >>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000015 00000 n \n0000000060 00000 n \n0000000111 00000 n \ntrailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n156\n%%EOF', 'binary');
    
    const result = await extractTextFromPDFBuffer(simplePdfBuffer);
    console.log('Extraction successful!');
    console.log('Extracted text length:', result.length);
    console.log('Extracted text:', JSON.stringify(result));
  } catch (error) {
    console.error('Error during PDF extraction:', error.message);
    console.error('Stack trace:', error.stack);
  }
  
  console.log('\nDebug script completed.');
}

// Run the debug function if this script is executed directly
if (require.main === module) {
  debugPdfExtraction();
}

module.exports = debugPdfExtraction;