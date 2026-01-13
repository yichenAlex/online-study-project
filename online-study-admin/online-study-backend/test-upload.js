// 测试上传封面接口
const http = require('http');
const fs = require('fs');
const path = require('path');

// 创建一个简单的测试图片文件
const testImagePath = path.join(__dirname, 'test-image.png');
const testImageContent = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
fs.writeFileSync(testImagePath, testImageContent);

// 构建 multipart/form-data 请求
const boundary = '--------------------------' + Date.now().toString(16);
const fileContent = fs.readFileSync(testImagePath);

const formData = `--${boundary}\r\n` +
  `Content-Disposition: form-data; name="file"; filename="test-image.png"\r\n` +
  `Content-Type: image/png\r\n\r\n`;

const footer = `\r\n--${boundary}--\r\n`;

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/vue-admin-template/course/uploadCover',
  method: 'POST',
  headers: {
    'Content-Type': `multipart/form-data; boundary=${boundary}`,
    'Content-Length': Buffer.byteLength(formData) + fileContent.length + Buffer.byteLength(footer),
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NjY3OGQ3ZWQ3Y2E2YTdiOGM0YmJiMSIsImlhdCI6MTc2ODMyMzQzNywiZXhwIjoxNzY4MzIzNTIzfQ.AN6AJQmZRNL-j7T_GUtm-aFHpSn66WwbkNBP3e7SPWA'
  }
};

const req = http.request(options, (res) => {
  console.log(`=== 后端上传接口测试结果 ===`);
  console.log(`状态码: ${res.statusCode}`);
  console.log(`响应头: ${JSON.stringify(res.headers)}`);
  
  res.on('data', (d) => {
    console.log(`响应数据: ${d}`);
  });
});

req.on('error', (error) => {
  console.error(`=== 后端上传接口测试失败 ===`);
  console.error(`错误: ${error.message}`);
});

// 发送请求数据
req.write(formData);
req.write(fileContent);
req.end(footer);

// 清理测试文件
setTimeout(() => {
  fs.unlinkSync(testImagePath);
}, 1000);
