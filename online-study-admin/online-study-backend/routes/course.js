const express = require('express');
const router = express.Router();
const CourseController = require('../controllers/CourseController');
const auth = require('../middlewares/auth');
const { courseValidator, validate } = require('../utils/validator');
const upload = require('../middlewares/upload');

// 获取课程列表
router.get('/list', auth, CourseController.getCourseList);

// 获取课程详情
router.get('/detail/:id', auth, CourseController.getCourseDetail);

// 添加课程
router.post('/add', auth, courseValidator, validate, CourseController.addCourse);

// 更新课程
router.put('/update/:id', auth, courseValidator, validate, CourseController.updateCourse);

// 删除课程
router.delete('/delete/:id', auth, CourseController.deleteCourse);

// 上传课程封面
router.post('/uploadCover', auth, upload.single('file'), CourseController.uploadCover);

module.exports = router;
