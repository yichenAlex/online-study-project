const express = require('express');
const router = express.Router();
const User = require('../../../models/User');
const jwt = require('jsonwebtoken');
const config = require('../../../config');
const auth = require('../../../middlewares/auth');

// 生成JWT token
const generateToken = (user) => {
  return jwt.sign({
    id: user._id,
    username: user.username
  }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn
  });
};

// 简单登录接口 - 用户名密码登录
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // 基本参数验证
    if (!username || !password) {
      return res.status(400).json({
        code: 400,
        message: '用户名和密码不能为空'
      });
    }
    
    // 查找用户
    const user = await User.findOne({ username });
    
    // 简单密码比较（课设项目，简化处理）
    if (!user || user.password !== password) {
      return res.status(401).json({
        code: 401,
        message: '用户名或密码错误'
      });
    }
    
    // 生成token
    const token = generateToken(user);
    
    // 返回响应
    res.json({
      code: 200,
      message: '登录成功',
      data: {
        token,
        userInfo: {
          id: user._id,
          username: user.username,
          nickname: user.nickname || '用户',
          avatar: user.avatar || '/uploads/default-avatar.png',
          phone: user.phone || '',
          gender: user.gender || 0,
          role: user.role || 'student'
        }
      }
    });
  } catch (err) {
    console.error('登录错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 微信登录接口 - 简化版
router.post('/wechat-login', async (req, res) => {
  try {
    const { code } = req.body;
    
    if (!code) {
      return res.status(400).json({
        code: 400,
        message: '微信登录凭证不能为空'
      });
    }
    
    // 简化处理：直接用code创建openid
    const openid = `mock_openid_${code}`;
    
    // 查找或创建用户
    let user = await User.findOne({ openid });
    
    if (!user) {
      // 创建微信用户时需要提供必填字段的默认值
      const timestamp = Date.now();
      user = await User.create({
        openid,
        username: `wxuser_${timestamp}`,
        email: `wxuser_${timestamp}@example.com`, // 生成默认邮箱
        phone: `1380000${timestamp % 10000}`, // 生成默认手机号
        password: `wxpass_${timestamp}`, // 生成默认密码
        nickname: '微信用户',
        avatar: 'https://thirdwx.qlogo.cn/mmopen/vi_32/Q0j4TwGTfTI7bU2XsYjMiaR1k8n7s82dF/132'
      });
    }
    
    // 生成token
    const token = generateToken(user);
    
    // 返回响应
    res.json({
      code: 200,
      message: '微信登录成功',
      data: {
        token,
        userInfo: {
          id: user._id,
          openid: user.openid,
          nickname: user.nickname,
          avatar: user.avatar,
          gender: user.gender || 1
        }
      }
    });
  } catch (err) {
    console.error('微信登录错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 获取用户信息接口
router.get('/info', auth, async (req, res) => {
  try {
    // 从auth中间件获取用户id
    const userId = req.user.id;
    
    // 查找用户信息
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在'
      });
    }
    
    // 返回用户信息
    res.json({
      code: 200,
      message: '获取成功',
      data: {
        id: user._id,
        username: user.username,
        nickname: user.nickname || '用户',
        avatar: user.avatar || '/uploads/default-avatar.png',
        phone: user.phone || '',
        gender: user.gender || 0,
        grade: user.grade || '',
        school: user.school || '',
        role: user.role || 'student'
      }
    });
  } catch (err) {
    console.error('获取用户信息错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 更新用户信息接口
router.post('/update', auth, async (req, res) => {
  try {
    // 从auth中间件获取用户id
    const userId = req.user.id;
    
    // 获取更新的字段
    const { nickname, avatar, gender, grade, school } = req.body;
    
    // 构建更新对象
    const updateData = {};
    if (nickname !== undefined) updateData.nickname = nickname;
    if (avatar !== undefined) updateData.avatar = avatar;
    if (gender !== undefined) updateData.gender = gender;
    if (grade !== undefined) updateData.grade = grade;
    if (school !== undefined) updateData.school = school;
    
    // 更新用户信息
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, select: '-password' }
    );
    
    if (!updatedUser) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在'
      });
    }
    

    
    // 返回更新后的用户信息
    res.json({
      code: 200,
      message: '更新成功',
      data: {
        id: updatedUser._id,
        nickname: updatedUser.nickname,
        avatar: updatedUser.avatar,
        gender: updatedUser.gender,
        grade: updatedUser.grade,
        school: updatedUser.school
      }
    });
  } catch (err) {
    console.error('更新用户信息错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

// 退出登录接口
router.post('/logout', auth, async (req, res) => {
  try {
    // JWT是无状态的，客户端删除token即可
    // 这里可以添加一些清理工作（如token黑名单等），简化版本中只返回成功
    res.json({
      code: 200,
      message: '退出成功',
      data: {}
    });
  } catch (err) {
    console.error('退出登录错误:', err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误'
    });
  }
});

module.exports = router;
