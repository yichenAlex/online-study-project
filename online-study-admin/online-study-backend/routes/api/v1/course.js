const express = require('express');
const router = express.Router();
const Course = require('../../../models/Course');
const Order = require('../../../models/Order');
const Collection = require('../../../models/Collection');
const auth = require('../../../middlewares/auth');

// 获取课程列表接口
router.get('/', async (req, res) => {
  try {
    // 获取请求参数
    const { page = 1, pageSize = 10, subjectId, grade, type, sort } = req.query;
    
    // 构建查询条件
    const query = {};
    if (subjectId) query.subject_id = subjectId;
    if (grade) query.grade = grade;
    if (type) query.type = type;
    
    // 构建排序条件
    const sortOptions = {};
    switch (sort) {
      case 'hot':
        sortOptions.students = -1;
        break;
      case 'new':
        sortOptions.createTime = -1;
        break;
      case 'price_asc':
        sortOptions.price = 1;
        break;
      case 'price_desc':
        sortOptions.price = -1;
        break;
      default:
        sortOptions.createTime = -1;
    }
    
    // 计算分页参数
    const skip = (page - 1) * pageSize;
    
    // 查询课程列表
    const courses = await Course.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(pageSize))
      .select('-description -intro'); // 排除详细描述字段
    
    // 获取总条数
    const total = await Course.countDocuments(query);
    
    // 格式化响应数据
    const formattedCourses = courses.map(course => ({
      id: course._id,
      title: course.title,
      cover: course.cover,
      price: course.price.toFixed(2),
      t_price: course.t_price.toFixed(2),
      type: course.type,
      students: course.students
    }));
    
    res.json({
      code: 200,
      message: '获取成功',
      data: {
        total,
        page: parseInt(page),
        pageSize: parseInt(pageSize),
        list: formattedCourses
      }
    });
  } catch (err) {
    console.error('获取课程列表错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 获取课程详情接口
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // 查询课程基本信息
    const course = await Course.findById(id);
    
    if (!course) {
      return res.status(404).json({
        code: 404,
        message: '课程不存在'
      });
    }
    
    // 模拟章节数据
    const chapters = [
      {
        title: '第一章：课程介绍',
        lessons: [
          { id: 1, title: '1.1 课程概述', duration: '15:30' },
          { id: 2, title: '1.2 学习目标', duration: '10:20' },
          { id: 3, title: '1.3 学习方法', duration: '12:45' }
        ]
      },
      {
        title: '第二章：基础知识',
        lessons: [
          { id: 4, title: '2.1 基本概念', duration: '20:15' },
          { id: 5, title: '2.2 核心原理', duration: '25:30' }
        ]
      }
    ];
    
    // 模拟教师数据
    const teacher = {
      name: course.teacher,
      title: '高级教师',
      experience: '10年教学经验',
      avatar: 'https://example.com/teacher1.png',
      intro: '<p>优秀教师，教学经验丰富...</p>'
    };
    
    // 模拟评价数据
    const reviews = [
      {
        user: '学生小明',
        rating: 5,
        time: '2024-05-10',
        content: '课程非常好，老师讲解清晰...',
        image: ''
      },
      {
        user: '学生小红',
        rating: 4,
        time: '2024-05-15',
        content: '学习效果不错，内容丰富...',
        image: ''
      }
    ];
    
    // 格式化响应数据
    const responseData = {
      id: course._id,
      title: course.title,
      cover: course.cover,
      grade: course.grade,
      subject: '数学', // 这里可以根据subject_id查询学科名称，暂时硬编码
      type: course.type,
      price: course.price.toFixed(2),
      t_price: course.t_price.toFixed(2),
      students: course.students,
      lessons: course.lessons,
      rating: course.rating,
      intro: course.intro,
      chapters,
      teacher,
      reviews
    };
    
    res.json({
      code: 200,
      message: '获取成功',
      data: responseData
    });
  } catch (err) {
    console.error('获取课程详情错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 购买课程接口
router.post('/:id/buy', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    // 查询课程信息
    const course = await Course.findById(id);
    
    if (!course) {
      return res.status(404).json({
        code: 404,
        message: '课程不存在'
      });
    }
    
    // 生成订单号
    const orderNo = `ORD${Date.now()}${Math.random().toString(16).substr(2, 8)}`;
    
    // 创建订单
    const order = await Order.create({
      orderNo,
      userId,
      courseId: id,
      price: course.price,
      status: 2, // 直接设置为已支付状态，简化处理
      payTime: Date.now()
    });
    
    // 更新课程学习人数
    await Course.findByIdAndUpdate(id, {
      $inc: { students: 1 }
    });
    
    // 返回订单信息
    res.json({
      code: 200,
      message: '购买成功',
      data: {
        orderId: order.orderNo,
        courseId: id,
        price: course.price.toFixed(2),
        createTime: order.createTime.toISOString().slice(0, 19).replace('T', ' ')
      }
    });
  } catch (err) {
    console.error('购买课程错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 检查课程是否已购买接口
router.get('/:id/check-purchase', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    // 查询用户是否购买了该课程（已支付或已完成状态）
    const order = await Order.findOne({
      userId,
      courseId: id,
      status: { $in: [2, 4] } // 2-已支付，4-已完成
    });
    
    // 返回检查结果
    res.json({
      code: 200,
      message: '查询成功',
      data: {
        purchased: !!order // 将order对象转换为布尔值
      }
    });
  } catch (err) {
    console.error('检查课程购买状态错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 收藏/取消收藏课程接口
router.post('/:id/collection', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    // 查询是否已收藏
    const existingCollection = await Collection.findOne({
      userId,
      courseId: id
    });
    
    if (existingCollection) {
      // 已收藏，取消收藏
      await Collection.findByIdAndDelete(existingCollection._id);
      res.json({
        code: 200,
        message: '取消收藏成功',
        data: {
          collected: false
        }
      });
    } else {
      // 未收藏，添加收藏
      await Collection.create({
        userId,
        courseId: id
      });
      res.json({
        code: 200,
        message: '收藏成功',
        data: {
          collected: true
        }
      });
    }
  } catch (err) {
    console.error('收藏/取消收藏课程错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 检查课程是否已收藏接口
router.get('/:id/check-collection', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    // 查询是否已收藏
    const collection = await Collection.findOne({
      userId,
      courseId: id
    });
    
    // 返回检查结果
    res.json({
      code: 200,
      message: '查询成功',
      data: {
        collected: !!collection // 将collection对象转换为布尔值
      }
    });
  } catch (err) {
    console.error('检查课程收藏状态错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

module.exports = router;