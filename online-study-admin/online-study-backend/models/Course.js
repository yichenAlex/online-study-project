const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  // 扩展字段
  grade: {
    type: String,
    required: true
  },
  subject_id: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['video', 'audio', 'live'] // 更新为接口文档定义的类型
  },
  price: {
    type: Number,
    required: true,
    default: 0
  },
  t_price: {
    type: Number,
    required: true,
    default: 0
  },
  cover: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  intro: {
    type: String,
    required: true
  },
  students: {
    type: Number,
    default: 0
  },
  lessons: {
    type: Number,
    required: true,
    default: 0
  },
  rating: {
    type: Number,
    default: 0
  },
  teacher_id: {
    type: Number,
    required: true
  },
  teacher: {
    type: String,
    required: true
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

module.exports = mongoose.model('Course', CourseSchema);
