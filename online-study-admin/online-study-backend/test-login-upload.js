// 先登录获取token，再测试上传接口
const http = require('http');
const fs = require('fs');
const path = require('path');

// 登录获取token
const login = async () => {
  const loginData = JSON.stringify({
    username: 'admin',
    password: '123456'
  });

  const options = {
    hostname: 'localhost',
    port: 3001,
    path: '/vue-admin-template/user/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': loginData.length
    }
  };

  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          if (result.code === 20000 && result.data && result.data.token) {
            resolve(result.data.token);
          } else {
            reject(new Error('登录失败: ' + (result.message || '未知错误')));
          }
        } catch (err) {
          reject(new Error('登录响应解析失败'));
        }
      });
    });
    req.on('error', reject);
    req.write(loginData);
    req.end();
  });
};

// 测试上传接口
const testUpload = async (token) => {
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
      'Authorization': 'Bearer ' + token
    }
  };

  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          resolve({ statusCode: res.statusCode, data: result });
        } catch (err) {
          reject(new Error('上传响应解析失败'));
        }
      });
    });
    req.on('error', reject);
    req.write(formData);
    req.write(fileContent);
    req.end(footer);
  }).finally(() => {
    // 清理测试文件
    fs.unlinkSync(testImagePath);
  });
};

// 运行测试
const runTest = async () => {
  try {
    console.log('=== 登录获取token ===');
    const token = await login();
    console.log('获取到token:', token);

    console.log('\n=== 测试上传封面接口 ===');
    const uploadResult = await testUpload(token);
    console.log('状态码:', uploadResult.statusCode);
    console.log('响应数据:', JSON.stringify(uploadResult.data, null, 2));

    if (uploadResult.statusCode === 200 && uploadResult.data.code === 20000) {
      console.log('✅ 上传接口测试成功！');
    } else {
      console.log('❌ 上传接口测试失败！');
    }
  } catch (error) {
    console.error('测试失败:', error.message);
  }
};

runTest();
