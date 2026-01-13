const Course = require('../models/Course');
const { courseValidator, validate } = require('../utils/validator');
const path = require('path');
const fs = require('fs');
const config = require('../config');

// 获取课程列表
exports.getCourseList = async (req, res, next) => {
  try {
    const { page = 1, pageSize = 10, title, type } = req.query;
    
    // 构建查询条件
    const query = {};
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (type) {
      query.type = type;
    }
    
    // 获取总条数
    const total = await Course.countDocuments(query);
    
    // 获取课程列表
    const list = await Course.find(query)
      .skip((page - 1) * pageSize)
      .limit(parseInt(pageSize))
      .sort({ createTime: -1 });
    
    // 将_id转换为id
    const formattedList = list.map(item => ({
      ...item.toObject(),
      id: item._id,
      _id: undefined
    }));
    
    res.json({
      code: 20000,
      data: {
        total,
        list: formattedList
      }
    });
  } catch (err) {
    next(err);
  }
};

// 获取课程详情
exports.getCourseDetail = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const course = await Course.findById(id);
    
    if (!course) {
      return res.status(404).json({
        code: 404,
        message: '课程不存在'
      });
    }
    
    // 将_id转换为id
    const formattedCourse = {
      ...course.toObject(),
      id: course._id,
      _id: undefined
    };
    
    res.json({
      code: 20000,
      data: formattedCourse
    });
  } catch (err) {
    next(err);
  }
};

// 添加课程
exports.addCourse = async (req, res, next) => {
  try {
    const courseData = req.body;
    
    // 创建课程
    const course = await Course.create(courseData);
    
    // 将_id转换为id
    const formattedCourse = {
      ...course.toObject(),
      id: course._id,
      _id: undefined
    };
    
    res.json({
      code: 20000,
      message: '添加成功',
      data: formattedCourse
    });
  } catch (err) {
    next(err);
  }
};

// 更新课程
exports.updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const courseData = req.body;
    
    // 更新课程
    const course = await Course.findByIdAndUpdate(id, courseData, { new: true });
    
    if (!course) {
      return res.status(404).json({
        code: 404,
        message: '课程不存在'
      });
    }
    
    // 将_id转换为id
    const formattedCourse = {
      ...course.toObject(),
      id: course._id,
      _id: undefined
    };
    
    res.json({
      code: 20000,
      message: '更新成功',
      data: formattedCourse
    });
  } catch (err) {
    next(err);
  }
};

// 删除课程
exports.deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // 删除课程
    const course = await Course.findByIdAndDelete(id);
    
    if (!course) {
      return res.status(404).json({
        code: 404,
        message: '课程不存在'
      });
    }
    
    res.json({
      code: 20000,
      message: '删除成功'
    });
  } catch (err) {
    next(err);
  }
};

// 上传课程封面
exports.uploadCover = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        code: 40000,
        message: '请选择要上传的文件'
      });
    }
    
    // 构建文件URL
    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    
    res.json({
      code: 20000,
      data: {
        url: fileUrl
      },
      message: '上传成功'
    });
  } catch (err) {
    next(err);
  }
};
