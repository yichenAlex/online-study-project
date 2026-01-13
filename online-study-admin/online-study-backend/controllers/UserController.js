const User = require('../models/User');
const jwt = require('jsonwebtoken');
const config = require('../config');
const { loginValidator, validate } = require('../utils/validator');

// 生成token
const generateToken = (id) => {
  return jwt.sign({ id }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
};

// 用户登录
exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    
    // 查找用户
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({
        code: 60204,
        message: '账号或密码错误'
      });
    }
    
    // 验证密码（课设项目，简化处理，直接比较明文）
    if (user.password !== password) {
      return res.status(401).json({
        code: 60204,
        message: '账号或密码错误'
      });
    }
    
    // 检查用户状态
    if (user.status === 0) {
      return res.status(401).json({
        code: 50008,
        message: '用户已被禁用'
      });
    }
    
    // 生成token
    const token = generateToken(user._id);
    
    res.json({
      code: 20000,
      data: { token }
    });
  } catch (err) {
    next(err);
  }
};

// 获取用户信息
exports.getUserInfo = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        code: 50008,
        message: '用户不存在'
      });
    }
    
    res.json({
      code: 20000,
      data: {
        roles: ['admin'], // 简化处理，实际应该从数据库获取角色信息
        name: user.username,
        avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif'
      }
    });
  } catch (err) {
    next(err);
  }
};

// 用户退出
exports.logout = (req, res) => {
  // 退出逻辑可以在客户端处理，比如清除localStorage中的token
  res.json({
    code: 20000,
    data: 'success'
  });
};

// 获取用户列表
exports.getUserList = async (req, res, next) => {
  try {
    const { page = 1, pageSize = 10, username, status } = req.query;
    
    // 构建查询条件
    const query = {};
    if (username) {
      query.username = { $regex: username, $options: 'i' };
    }
    if (status !== undefined && status !== '') {
      query.status = parseInt(status);
    }
    
    // 获取总条数
    const total = await User.countDocuments(query);
    
    // 获取用户列表
    const list = await User.find(query)
      .select('-password')
      .skip((page - 1) * pageSize)
      .limit(parseInt(pageSize))
      .sort({ createTime: -1 });
    
    res.json({
      code: 20000,
      data: {
        total,
        list
      }
    });
  } catch (err) {
    next(err);
  }
};

// 获取用户详情
exports.getUserDetail = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const user = await User.findById(id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在'
      });
    }
    
    res.json({
      code: 20000,
      data: user
    });
  } catch (err) {
    next(err);
  }
};

// 更新用户状态
exports.updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // 验证状态值
    if (![0, 1].includes(parseInt(status))) {
      return res.status(400).json({
        code: 40000,
        message: '状态值只能是0或1'
      });
    }
    
    const user = await User.findByIdAndUpdate(id, { status: parseInt(status) }, { new: true });
    
    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在'
      });
    }
    
    res.json({
      code: 20000,
      message: '更新成功'
    });
  } catch (err) {
    next(err);
  }
};
