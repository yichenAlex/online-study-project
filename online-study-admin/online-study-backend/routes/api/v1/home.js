const express = require('express');
const router = express.Router();

// 获取轮播图列表接口
router.get('/banners', async (req, res) => {
  try {
    // 模拟轮播图数据
    const banners = [
      {
        id: 1,
        src: 'https://example.com/banner1.png',
        url: '/pages/course/detail?id=1'
      },
      {
        id: 2,
        src: 'https://example.com/banner2.png',
        url: '/pages/course/category?type=recommend'
      },
      {
        id: 3,
        src: 'https://example.com/banner3.png',
        url: '/pages/course/category?type=live'
      }
    ];
    
    res.json({
      code: 200,
      message: '获取成功',
      data: banners
    });
  } catch (err) {
    console.error('获取轮播图错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 获取导航菜单列表接口
router.get('/nav-icons', async (req, res) => {
  try {
    // 模拟导航菜单数据
    const navIcons = [
      {
        id: 1,
        icon: 'course.png',
        text: '全部课程',
        path: '/pages/course/category'
      },
      {
        id: 2,
        icon: 'pt.png',
        text: '精品课程',
        path: '/pages/course/category?type=recommend'
      },
      {
        id: 3,
        icon: 'column.png',
        text: '直播课堂',
        path: '/pages/course/category?type=live'
      },
      {
        id: 4,
        icon: 'test.png',
        text: '在线测试',
        path: '/pages/exam/index'
      }
    ];
    
    res.json({
      code: 200,
      message: '获取成功',
      data: navIcons
    });
  } catch (err) {
    console.error('获取导航菜单错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 获取推荐课程列表接口
router.get('/recommended-courses', async (req, res) => {
  try {
    // 模拟推荐课程数据
    const recommendedCourses = [
      {
        id: 1,
        title: '小学数学基础课程',
        cover: 'https://example.com/cover1.png',
        price: '99.00',
        t_price: '199.00',
        type: 'video',
        students: 1234
      },
      {
        id: 2,
        title: '初中英语语法精讲',
        cover: 'https://example.com/cover2.png',
        price: '129.00',
        t_price: '258.00',
        type: 'video',
        students: 892
      },
      {
        id: 3,
        title: '高中数学函数专题',
        cover: 'https://example.com/cover3.png',
        price: '159.00',
        t_price: '318.00',
        type: 'video',
        students: 2156
      }
    ];
    
    res.json({
      code: 200,
      message: '获取成功',
      data: recommendedCourses
    });
  } catch (err) {
    console.error('获取推荐课程错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 获取热门课程列表接口
router.get('/hot-courses', async (req, res) => {
  try {
    // 模拟热门课程数据
    const hotCourses = [
      {
        id: 5,
        title: '小升初数学冲刺',
        cover: 'https://example.com/cover5.png',
        price: '199.00',
        t_price: '398.00',
        type: 'video',
        students: 2341
      },
      {
        id: 6,
        title: '中考化学总复习',
        cover: 'https://example.com/cover6.png',
        price: '259.00',
        t_price: '518.00',
        type: 'video',
        students: 1567
      },
      {
        id: 7,
        title: '高考物理实验指导',
        cover: 'https://example.com/cover7.png',
        price: '299.00',
        t_price: '598.00',
        type: 'video',
        students: 3245
      }
    ];
    
    res.json({
      code: 200,
      message: '获取成功',
      data: hotCourses
    });
  } catch (err) {
    console.error('获取热门课程错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 获取学科分类列表接口
router.get('/subjects', async (req, res) => {
  try {
    // 模拟学科分类数据
    const subjects = [
      { id: 1, name: '语文', icon: 'https://example.com/c1.png' },
      { id: 2, name: '数学', icon: 'https://example.com/c2.png' },
      { id: 3, name: '英语', icon: 'https://example.com/c3.png' },
      { id: 4, name: '物理', icon: 'https://example.com/c4.png' },
      { id: 5, name: '化学', icon: 'https://example.com/c5.png' },
      { id: 6, name: '生物', icon: 'https://example.com/c6.png' },
      { id: 7, name: '历史', icon: 'https://example.com/c7.png' },
      { id: 8, name: '地理', icon: 'https://example.com/c8.png' },
      { id: 9, name: '政治', icon: 'https://example.com/c9.png' }
    ];
    
    res.json({
      code: 200,
      message: '获取成功',
      data: subjects
    });
  } catch (err) {
    console.error('获取学科分类错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

module.exports = router;