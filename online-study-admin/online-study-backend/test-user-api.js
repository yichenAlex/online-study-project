const axios = require('axios');

// 测试服务器地址
const BASE_URL = 'http://localhost:3001/api/v1';

let token = '';
let userId = '';

// 测试用户名密码登录
async function testLogin() {
  console.log('=== 测试用户名密码登录接口 ===');
  try {
    const response = await axios.post(`${BASE_URL}/user/login`, {
      username: 'testuser',
      password: 'test123'
    });
    console.log('登录成功:', response.data);
    token = response.data.data.token;
    userId = response.data.data.userInfo.id;
    return true;
  } catch (error) {
    console.error('登录失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试微信登录
async function testWechatLogin() {
  console.log('\n=== 测试微信登录接口 ===');
  try {
    // 使用不同的code创建新用户
    const response = await axios.post(`${BASE_URL}/user/wechat-login`, {
      code: 'test_new_user_456'
    });
    console.log('微信登录成功:', response.data);
    // 保存token供后续测试使用
    token = response.data.data.token;
    return true;
  } catch (error) {
    console.error('微信登录失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试获取用户信息
async function testGetUserInfo() {
  console.log('\n=== 测试获取用户信息接口 ===');
  try {
    const response = await axios.get(`${BASE_URL}/user/info`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('获取用户信息成功:', response.data);
    return true;
  } catch (error) {
    console.error('获取用户信息失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试更新用户信息
async function testUpdateUserInfo() {
  console.log('\n=== 测试更新用户信息接口 ===');
  try {
    const response = await axios.post(`${BASE_URL}/user/update`, {
      nickname: '测试用户',
      gender: 1,
      grade: '七年级',
      school: '测试学校'
    }, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('更新用户信息成功:', response.data);
    return true;
  } catch (error) {
    console.error('更新用户信息失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试退出登录
async function testLogout() {
  console.log('\n=== 测试退出登录接口 ===');
  try {
    const response = await axios.post(`${BASE_URL}/user/logout`, {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('退出登录成功:', response.data);
    return true;
  } catch (error) {
    console.error('退出登录失败:', error.response?.data || error.message);
    return false;
  }
}

// 运行所有测试
async function runAllTests() {
  console.log('开始测试用户管理接口...\n');
  
  // 测试微信登录（不需要现有用户）
  const wechatLoginSuccess = await testWechatLogin();
  
  if (wechatLoginSuccess) {
    // 使用微信登录的token测试其他需要认证的接口
    await testGetUserInfo();
    await testUpdateUserInfo();
    // 重新获取用户信息，验证更新是否生效
    await testGetUserInfo();
    await testLogout();
  }
  
  // 测试用户名密码登录（需要先有测试用户）
  await testLogin();
  
  console.log('\n所有接口测试完成！');
}

// 检查是否安装了axios
if (!require.resolve('axios')) {
  console.error('请先安装axios: npm install axios');
  process.exit(1);
}

// 运行测试
runAllTests();
