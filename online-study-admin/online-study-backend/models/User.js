const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  // 微信登录相关字段
  openid: {
    type: String,
    unique: true,
    sparse: true
  },
  // 用户信息字段
  nickname: {
    type: String
  },
  avatar: {
    type: String
  },
  gender: {
    type: Number,
    enum: [0, 1, 2], // 0-未知，1-男，2-女
    default: 0
  },
  grade: {
    type: String
  },
  school: {
    type: String
  },
  role: {
    type: String,
    enum: ['admin', 'teacher', 'student'],
    default: 'student'
  },
  // 系统字段
  status: {
    type: Number,
    default: 1, // 1-启用，0-禁用
    enum: [0, 1]
  },
  createTime: {
    type: Date,
    default: Date.now
  },
  updateTime: {
    type: Date,
    default: Date.now
  }
});

// 密码加密中间件（课设项目，暂时禁用）
/* UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
}); */

// 密码比较方法
UserSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
