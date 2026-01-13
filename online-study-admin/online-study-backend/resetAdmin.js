// 重置管理员账号
const User = require('./models/User');
const connectDB = require('./db');

const resetAdmin = async () => {
  try {
    // 连接数据库
    await connectDB();
    
    // 删除现有的管理员账号
    await User.deleteOne({ username: 'admin' });
    console.log('已删除现有管理员账号');
    
    // 创建新的管理员账号（明文密码）
    const admin = new User({
      username: 'admin',
      password: '123456', // 明文密码
      email: 'admin@example.com',
      phone: '13800138000',
      status: 1
    });
    
    await admin.save();
    console.log('管理员账号已重置成功');
    console.log('用户名: admin');
    console.log('密码: 123456');
    process.exit(0);
  } catch (err) {
    console.error('重置管理员账号失败:', err.message);
    process.exit(1);
  }
};

resetAdmin();
