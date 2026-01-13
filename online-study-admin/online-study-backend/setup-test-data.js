const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');
const config = require('./config');

// 连接数据库
mongoose.connect(config.mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('MongoDB Connected');
  return setupTestData();
})
.catch(err => {
  console.error('MongoDB Connection Error:', err);
  process.exit(1);
});

// 创建测试数据
async function setupTestData() {
  try {
    console.log('开始创建测试数据...');
    
    // 1. 创建测试用户
    const testUser = {
      username: 'test_user',
      password: 'password123',
      email: 'test_user@example.com',
      phone: '13800138000',
      nickname: '测试用户',
      avatar: 'https://example.com/avatar.png',
      grade: '三年级',
      school: '测试学校',
      role: 'student'
    };
    
    // 检查用户是否已存在
    const existingUser = await User.findOne({ username: testUser.username });
    if (existingUser) {
      console.log('测试用户已存在，跳过创建');
    } else {
      await User.create(testUser);
      console.log('测试用户创建成功:', testUser.username);
    }
    
    // 2. 创建测试课程数据
    const testCourses = [
      {
        title: '数学基础课程',
        grade: '三年级',
        subject_id: 1,
        type: 'video',
        price: 19.99,
        t_price: 99.99,
        cover: 'https://example.com/math_course_cover.png',
        description: '这是一门数学基础课程，适合三年级学生学习',
        intro: '<p>本课程主要讲解数学基础知识，包括加减乘除、分数、小数等内容。</p>',
        students: 120,
        lessons: 15,
        rating: 4.8,
        teacher_id: 1,
        teacher: '张老师'
      },
      {
        title: '英语入门课程',
        grade: '三年级',
        subject_id: 2,
        type: 'audio',
        price: 29.99,
        t_price: 129.99,
        cover: 'https://example.com/english_course_cover.png',
        description: '这是一门英语入门课程，适合三年级学生学习',
        intro: '<p>本课程主要讲解英语基础知识，包括字母、单词、简单句子等内容。</p>',
        students: 85,
        lessons: 20,
        rating: 4.6,
        teacher_id: 2,
        teacher: '李老师'
      },
      {
        title: '科学探索课程',
        grade: '三年级',
        subject_id: 3,
        type: 'live',
        price: 39.99,
        t_price: 149.99,
        cover: 'https://example.com/science_course_cover.png',
        description: '这是一门科学探索课程，适合三年级学生学习',
        intro: '<p>本课程主要讲解科学基础知识，包括生物、物理、化学等内容。</p>',
        students: 60,
        lessons: 10,
        rating: 4.9,
        teacher_id: 3,
        teacher: '王老师'
      }
    ];
    
    // 批量创建课程
    for (const courseData of testCourses) {
      const existingCourse = await Course.findOne({ title: courseData.title });
      if (existingCourse) {
        console.log(`课程 ${courseData.title} 已存在，跳过创建`);
      } else {
        await Course.create(courseData);
        console.log(`课程 ${courseData.title} 创建成功`);
      }
    }
    
    console.log('测试数据创建完成！');
    mongoose.connection.close();
    process.exit(0);
    
  } catch (err) {
    console.error('创建测试数据失败:', err);
    mongoose.connection.close();
    process.exit(1);
  }
}