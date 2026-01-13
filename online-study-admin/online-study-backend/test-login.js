// 测试登录接口
const http = require('http');

const testLogin = async () => {
  const loginData = JSON.stringify({
    username: 'admin',
    password: '123456'
  });

  const options = {
    hostname: 'localhost',
    port: 3000,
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

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        resolve({ statusCode: res.statusCode, data: JSON.parse(data) });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.write(loginData);
    req.end();
  });
};

// 运行测试
const runTest = async () => {
  try {
    console.log('=== 测试登录接口 ===');
    const result = await testLogin();
    console.log('状态码:', result.statusCode);
    console.log('响应数据:', JSON.stringify(result.data, null, 2));
    
    if (result.statusCode === 200 && result.data.code === 20000) {
      console.log('✅ 登录测试成功！');
    } else {
      console.log('❌ 登录测试失败！');
    }
  } catch (error) {
    console.error('测试失败:', error.message);
  }
};

runTest();
