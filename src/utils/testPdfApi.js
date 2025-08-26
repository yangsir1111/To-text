// PDF API测试脚本

const fs = require('fs');

function testPdfApi(debugMode = false) {
  // Check if a PDF file path is provided as an argument
  const pdfFilePath = process.argv[2];
  
  if (!pdfFilePath) {
    console.log('Usage: node testPdfApi.js <path-to-pdf-file> [debug]');
    console.log('Example: node testPdfApi.js ./sample.pdf');
    console.log('Example (debug mode): node testPdfApi.js ./sample.pdf debug');
    console.log('\nNote: You need to provide an actual PDF file for testing.');
    console.log('If you don\'t have one, you can use one of these test files:');
    console.log('  node_modules/pdf-parse/test/data/01-valid.pdf');
    console.log('  node_modules/pdf-parse/test/data/02-valid.pdf');
    console.log('  node_modules/pdf-parse/test/data/04-valid.pdf');
    return;
  }
  
  const isDebugMode = process.argv[3] === 'debug' || debugMode;
  const port = isDebugMode ? 3001 : 3000;
  const path = isDebugMode ? '/test-upload' : '/api/text/extract-pdf';
  
  // Check if file exists
  if (!fs.existsSync(pdfFilePath)) {
    console.error('File not found:', pdfFilePath);
    return;
  }
  
  const http = require('http');
  
  // Read the PDF file
  const pdfBuffer = fs.readFileSync(pdfFilePath);
  
  // Generate boundary for multipart form data
  const boundary = '----FormDataBoundary' + Math.random().toString(16).substr(2);
  
  // Create the multipart form data
  const formData = [
    `--${boundary}`,
    'Content-Disposition: form-data; name="pdf"; filename="test.pdf"',
    'Content-Type: application/pdf',
    '',
    pdfBuffer,
    `--${boundary}--`,
    ''
  ];
  
  const formDataBuffer = Buffer.concat([
    ...formData.slice(0, formData.length - 2).map(item => Buffer.from(item + '\r\n')),
    Buffer.from(formData[formData.length - 2] + '\r\n'),
    Buffer.from(formData[formData.length - 1])
  ]);

  const options = {
    hostname: 'localhost',
    port: port,
    path: path,
    method: 'POST',
    headers: {
      'Content-Type': `multipart/form-data; boundary=${boundary}`,
      'Content-Length': formDataBuffer.length
    }
  };

  const req = http.request(options, (res) => {
    console.log(`Status Code: ${res.statusCode}`);
    console.log(`Response Headers: ${JSON.stringify(res.headers)}`);
    
    let responseData = '';
    
    res.on('data', (chunk) => {
      responseData += chunk;
    });
    
    res.on('end', () => {
      console.log('Response received from server');
      try {
        const result = JSON.parse(responseData);
        if (isDebugMode) {
          console.log('\nDebug Response:', JSON.stringify(result, null, 2));
        } else if (result.text) {
          console.log('\n✅ PDF text extraction successful!');
          console.log(`Extracted text length: ${result.text.length} characters`);
          if (result.text.trim().length > 0) {
            console.log('\nFirst 300 characters of extracted text:');
            console.log(result.text.substring(0, 300));
            console.log('\n--- End of excerpt ---');
          } else {
            console.log('No text content found in the PDF');
          }
        } else if (result.error) {
          console.log('\n❌ Error during PDF extraction:');
          console.log(result.error);
        } else {
          console.log('\nResponse:', responseData);
        }
      } catch (e) {
        console.log('Raw response:', responseData);
      }
    });
  });

  req.on('error', (error) => {
    console.error('Request Error:', error);
  });

  // Send form data
  req.write(formDataBuffer);
  req.end();
  
  console.log(`Sending PDF file: ${pdfFilePath}`);
  console.log(`File size: ${pdfBuffer.length} bytes`);
  console.log(`Target: ${isDebugMode ? 'Debug server' : 'Main server'} on port ${port}`);
}

// If this script is run directly, execute the test
if (require.main === module) {
  testPdfApi();
}

module.exports = testPdfApi;