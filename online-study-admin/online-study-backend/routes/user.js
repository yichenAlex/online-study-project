const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');
const auth = require('../middlewares/auth');
const { loginValidator, validate } = require('../utils/validator');

// 用户登录
router.post('/login', loginValidator, validate, UserController.login);

// 获取用户信息
router.get('/info', auth, UserController.getUserInfo);

// 用户退出
router.post('/logout', auth, UserController.logout);

// 获取用户列表
router.get('/list', auth, UserController.getUserList);

// 获取用户详情
router.get('/detail/:id', auth, UserController.getUserDetail);

// 更新用户状态
router.put('/status/:id', auth, UserController.updateUserStatus);

module.exports = router;
