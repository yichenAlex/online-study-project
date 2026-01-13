const axios = require('axios');

// 测试API的URL前缀
const API_BASE_URL = 'http://localhost:3001/api/v1';

// 测试用的用户信息
const testUser = {
  username: 'test_user',
  password: 'password123'
};

// 测试用的课程ID（需要根据实际情况修改）
let testCourseId = '';
// 登录后的token
let authToken = '';

// 登录函数
async function login() {
  try {
    const response = await axios.post(`${API_BASE_URL}/user/login`, testUser);
    if (response.data.code === 200) {
      authToken = response.data.data.token;
      console.log('登录成功，获取到token');
      return true;
    } else {
      console.error('登录失败:', response.data.message);
      return false;
    }
  } catch (error) {
    console.error('登录请求失败:', error.message);
    return false;
  }
}

// 测试获取课程列表接口
async function testCourseList() {
  try {
    const response = await axios.get(`${API_BASE_URL}/courses`, {
      params: {
        page: 1,
        pageSize: 5
      }
    });
    
    if (response.data.code === 200) {
      console.log('✅ 获取课程列表接口测试通过');
      console.log(`获取到 ${response.data.data.total} 门课程`);
      // 如果有课程，保存第一个课程的ID用于后续测试
      if (response.data.data.list.length > 0) {
        testCourseId = response.data.data.list[0].id;
        console.log(`使用课程ID ${testCourseId} 进行后续测试`);
      }
      return true;
    } else {
      console.error('❌ 获取课程列表接口测试失败:', response.data.message);
      return false;
    }
  } catch (error) {
    console.error('❌ 获取课程列表请求失败:', error.message);
    return false;
  }
}

// 测试获取课程详情接口
async function testCourseDetail() {
  if (!testCourseId) {
    console.log('⚠️  跳过获取课程详情测试，没有可用的课程ID');
    return true;
  }
  
  try {
    const response = await axios.get(`${API_BASE_URL}/courses/${testCourseId}`);
    
    if (response.data.code === 200) {
      console.log('✅ 获取课程详情接口测试通过');
      console.log(`课程标题: ${response.data.data.title}`);
      return true;
    } else {
      console.error('❌ 获取课程详情接口测试失败:', response.data.message);
      return false;
    }
  } catch (error) {
    console.error('❌ 获取课程详情请求失败:', error.message);
    return false;
  }
}

// 测试购买课程接口
async function testBuyCourse() {
  if (!testCourseId || !authToken) {
    console.log('⚠️  跳过购买课程测试，没有可用的课程ID或登录状态');
    return true;
  }
  
  try {
    const response = await axios.post(`${API_BASE_URL}/courses/${testCourseId}/buy`, {}, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    if (response.data.code === 200) {
      console.log('✅ 购买课程接口测试通过');
      console.log(`订单号: ${response.data.data.orderId}`);
      return true;
    } else {
      console.error('❌ 购买课程接口测试失败:', response.data.message);
      return false;
    }
  } catch (error) {
    console.error('❌ 购买课程请求失败:', error.message);
    return false;
  }
}

// 测试检查课程是否已购买接口
async function testCheckPurchase() {
  if (!testCourseId || !authToken) {
    console.log('⚠️  跳过检查购买状态测试，没有可用的课程ID或登录状态');
    return true;
  }
  
  try {
    const response = await axios.get(`${API_BASE_URL}/courses/${testCourseId}/check-purchase`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    if (response.data.code === 200) {
      console.log('✅ 检查课程购买状态接口测试通过');
      console.log(`课程购买状态: ${response.data.data.purchased ? '已购买' : '未购买'}`);
      return true;
    } else {
      console.error('❌ 检查课程购买状态接口测试失败:', response.data.message);
      return false;
    }
  } catch (error) {
    console.error('❌ 检查课程购买状态请求失败:', error.message);
    return false;
  }
}

// 测试收藏/取消收藏课程接口
async function testCollection() {
  if (!testCourseId || !authToken) {
    console.log('⚠️  跳过收藏课程测试，没有可用的课程ID或登录状态');
    return true;
  }
  
  try {
    // 先收藏课程
    let response = await axios.post(`${API_BASE_URL}/courses/${testCourseId}/collection`, {}, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    if (response.data.code !== 200) {
      console.error('❌ 收藏课程接口测试失败:', response.data.message);
      return false;
    }
    
    console.log('✅ 收藏课程接口测试通过');
    
    // 再取消收藏课程
    response = await axios.post(`${API_BASE_URL}/courses/${testCourseId}/collection`, {}, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    if (response.data.code !== 200) {
      console.error('❌ 取消收藏课程接口测试失败:', response.data.message);
      return false;
    }
    
    console.log('✅ 取消收藏课程接口测试通过');
    return true;
  } catch (error) {
    console.error('❌ 收藏/取消收藏请求失败:', error.message);
    return false;
  }
}

// 测试检查课程是否已收藏接口
async function testCheckCollection() {
  if (!testCourseId || !authToken) {
    console.log('⚠️  跳过检查收藏状态测试，没有可用的课程ID或登录状态');
    return true;
  }
  
  try {
    const response = await axios.get(`${API_BASE_URL}/courses/${testCourseId}/check-collection`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    if (response.data.code === 200) {
      console.log('✅ 检查课程收藏状态接口测试通过');
      console.log(`课程收藏状态: ${response.data.data.collected ? '已收藏' : '未收藏'}`);
      return true;
    } else {
      console.error('❌ 检查课程收藏状态接口测试失败:', response.data.message);
      return false;
    }
  } catch (error) {
    console.error('❌ 检查课程收藏状态请求失败:', error.message);
    return false;
  }
}

// 主测试函数
async function runTests() {
  console.log('开始测试课程管理接口...\n');
  
  // 按顺序执行测试
  await login();
  await testCourseList();
  await testCourseDetail();
  await testBuyCourse();
  await testCheckPurchase();
  await testCollection();
  await testCheckCollection();
  
  console.log('\n所有测试完成！');
}

// 运行测试
runTests();