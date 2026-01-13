const User = require('./models/User');
const connectDB = require('./db');

// 初始化管理员账号
const initAdmin = async () => {
  try {
    // 连接数据库
    await connectDB();
    
    // 检查是否已存在管理员账号
    const adminExists = await User.findOne({ username: 'admin' });
    if (adminExists) {
      console.log('管理员账号已存在');
      process.exit(0);
    }
    
    // 创建管理员账号
    const admin = new User({
      username: 'admin',
      password: '123456', // 初始密码
      email: 'admin@example.com',
      phone: '13800138000',
      status: 1
    });
    
    await admin.save();
    console.log('管理员账号创建成功');
    console.log('用户名: admin');
    console.log('密码: 123456');
    process.exit(0);
  } catch (err) {
    console.error('创建管理员账号失败:', err.message);
    process.exit(1);
  }
};

initAdmin();
