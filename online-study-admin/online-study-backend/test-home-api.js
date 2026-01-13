const axios = require('axios');

// 测试服务器地址
const BASE_URL = 'http://localhost:3001/api/v1';

// 测试获取轮播图列表
async function testBanners() {
  console.log('=== 测试获取轮播图列表接口 ===');
  try {
    const response = await axios.get(`${BASE_URL}/home/banners`);
    console.log('获取轮播图列表成功:', response.data);
    return true;
  } catch (error) {
    console.error('获取轮播图列表失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试获取导航菜单列表
async function testNavIcons() {
  console.log('\n=== 测试获取导航菜单列表接口 ===');
  try {
    const response = await axios.get(`${BASE_URL}/home/nav-icons`);
    console.log('获取导航菜单列表成功:', response.data);
    return true;
  } catch (error) {
    console.error('获取导航菜单列表失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试获取推荐课程列表
async function testRecommendedCourses() {
  console.log('\n=== 测试获取推荐课程列表接口 ===');
  try {
    const response = await axios.get(`${BASE_URL}/home/recommended-courses`);
    console.log('获取推荐课程列表成功:', response.data);
    return true;
  } catch (error) {
    console.error('获取推荐课程列表失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试获取热门课程列表
async function testHotCourses() {
  console.log('\n=== 测试获取热门课程列表接口 ===');
  try {
    const response = await axios.get(`${BASE_URL}/home/hot-courses`);
    console.log('获取热门课程列表成功:', response.data);
    return true;
  } catch (error) {
    console.error('获取热门课程列表失败:', error.response?.data || error.message);
    return false;
  }
}

// 测试获取学科分类列表
async function testSubjects() {
  console.log('\n=== 测试获取学科分类列表接口 ===');
  try {
    const response = await axios.get(`${BASE_URL}/home/subjects`);
    console.log('获取学科分类列表成功:', response.data);
    return true;
  } catch (error) {
    console.error('获取学科分类列表失败:', error.response?.data || error.message);
    return false;
  }
}

// 运行所有测试
async function runAllTests() {
  console.log('开始测试首页相关接口...\n');
  
  await testBanners();
  await testNavIcons();
  await testRecommendedCourses();
  await testHotCourses();
  await testSubjects();
  
  console.log('\n所有首页相关接口测试完成！');
}

// 运行测试
runAllTests();
